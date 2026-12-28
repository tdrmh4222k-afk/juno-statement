/*!
 * Salon Cloud Sync — 살롱 매출 대시보드 · 주마감표 폰 ↔ 아이패드 자동 동기화
 *
 * - 저장소: jsonstorage.com (CORS *, 별도 로그인 없음). sales / weekly 각각 별도 bin.
 * - 페이로드: AES-GCM 256 (PBKDF2-SHA256 파생 키)으로 암호화해 올린다. 평문 매출 데이터는 밖으로 나가지 않는다.
 *   (사용자에게 비밀번호를 묻지 않고 자동 동작하도록 앱 안에 키 파생 문구를 둔다.)
 * - localStorage 는 항상 로컬 캐시로 유지된다. 클라우드가 없거나 오프라인이어도 데이터는 기기에 남는다.
 * - 충돌: 각 기기의 데이터에 updatedAt(epoch ms)을 두고, 더 최신 쪽을 채택한다.
 *   updatedAt 이 아직 없는 기존 기기 데이터는 내용 순위(rank)로 비교해 더 많은/더 나중 기록을 우선 보존한다.
 */
(function (global) {
  'use strict';

  var CONFIG = {
    endpoint: 'https://jsonstorage.com/',
    bins: {
      sales: { id: 'vaPydLkZKegAXD', key: 'pKKyC8swUPiAqg2dXhkq9_5GCVBG_vb4' },
      weekly: { id: 'm-FqGh3W0bZNAe', key: 'HhqluU3d9H7EmqyUlEVNExgvwG4HAjRP' }
    },
    tags: {
      sales: 'juno-sales-sync',
      weekly: 'juno-weekly-sync'
    },
    // 자동 동기화용 키 파생 문구 (앱이 스스로 쓰는 값이라 사용자 입력은 없다)
    passphrase: 'fRsFKgvMsDLtfrUyHtx8YqcpaPrCr6BpIwrnwNUyAxLInLbZ',
    salt: 'JuM4PxSUSvvzCleLVgH6yA5S',
    iterations: 150000,
    version: 1,
    debounceMs: 650,
    pollMs: 20000,
    retryMs: 6000
  };

  /* ---------------- base64 · gzip ---------------- */
  function bytesToB64(buf) {
    var bytes = new Uint8Array(buf), bin = '', chunk = 0x8000, i;
    for (i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function b64ToBytes(b64) {
    var bin = atob(b64), bytes = new Uint8Array(bin.length), i;
    for (i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function gzipBytes(bytes) {
    if (typeof CompressionStream === 'undefined') return null;
    try {
      var stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    } catch (e) { return null; }
  }

  async function gunzipBytes(bytes) {
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  /* ---------------- AES-GCM ---------------- */
  var keyCache = {};

  async function getKey(tag) {
    if (keyCache[tag]) return keyCache[tag];
    var enc = new TextEncoder();
    var baseKey = await crypto.subtle.importKey('raw', enc.encode(CONFIG.passphrase), 'PBKDF2', false, ['deriveKey']);
    var key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: enc.encode(CONFIG.salt + ':' + tag), iterations: CONFIG.iterations, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
    keyCache[tag] = key;
    return key;
  }

  async function encryptPayload(tag, payload) {
    var key = await getKey(tag);
    var enc = new TextEncoder();
    var plain = enc.encode(JSON.stringify(payload));
    var gz = await gzipBytes(plain);
    var body = gz || plain;
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var ct = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: iv, additionalData: enc.encode(tag + ':v' + CONFIG.version) },
      key,
      body
    );
    return {
      app: tag,
      v: CONFIG.version,
      u: payload.u,
      gz: !!gz,
      iv: bytesToB64(iv),
      ct: bytesToB64(ct)
    };
  }

  async function decryptPayload(tag, envelope) {
    if (!envelope || typeof envelope !== 'object' || envelope.app !== tag || typeof envelope.iv !== 'string' || typeof envelope.ct !== 'string') {
      throw new Error('invalid envelope');
    }
    var key = await getKey(tag);
    var plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(envelope.iv), additionalData: new TextEncoder().encode(tag + ':v' + CONFIG.version) },
      key,
      b64ToBytes(envelope.ct)
    );
    var bytes = new Uint8Array(plainBuf);
    if (envelope.gz) bytes = await gunzipBytes(bytes);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  /* ---------------- 비교 도우미 ---------------- */
  function compareRank(a, b) {
    var n = Math.max(a.length, b.length), i, x, y;
    for (i = 0; i < n; i++) {
      x = a[i] === undefined ? 0 : a[i];
      y = b[i] === undefined ? 0 : b[i];
      if (x === y) continue;
      if (typeof x === 'number' && typeof y === 'number') return x > y ? 1 : -1;
      return String(x) > String(y) ? 1 : -1;
    }
    return 0;
  }

  var STATUS_TEXT = {
    syncing: '동기화 중…',
    synced: '☁️ 동기화됨',
    offline: '오프라인'
  };

  /* ---------------- 클라이언트 ---------------- */
  function create(options) {
    var appTag = options.app;
    var tag = CONFIG.tags[appTag];
    var bin = CONFIG.bins[appTag];
    if (!tag || !bin) throw new Error('unknown sync app: ' + appTag);
    var binUrl = CONFIG.endpoint + bin.id;
    var statusEl = options.statusEl || null;

    // 로컬이 아직 손대지 않은 '초기 기본값'인지 알려 주는 콜백(선택).
    // 이런 기본값은 어떤 경우에도 클라우드로 올리지 않는다 — 클라우드에 내용이 있으면 무조건 내려받는다.
    function isDefaultLocal() {
      try { return typeof options.isDefault === 'function' && !!options.isDefault(); } catch (e) { return false; }
    }

    var state = {
      started: false,
      dirty: false,
      pushing: false,
      pushAgain: false,
      pulling: false,
      pushTimer: null,
      retryTimer: null,
      pollTimer: null,
      lastSyncAt: 0,
      lastError: ''
    };

    function setStatus(s) {
      if (!statusEl) return;
      statusEl.textContent = STATUS_TEXT[s] || STATUS_TEXT.syncing;
      statusEl.setAttribute('data-state', s);
    }

    function supported() {
      return !!(global.crypto && global.crypto.subtle && typeof fetch === 'function');
    }

    /* ----- 올리기 ----- */
    function schedulePush(delay) {
      if (isDefaultLocal()) return;   // 초기 기본값은 절대 올리지 않는다
      state.dirty = true;
      setStatus('syncing');
      if (state.pushTimer) clearTimeout(state.pushTimer);
      state.pushTimer = setTimeout(function () {
        state.pushTimer = null;
        pushNow();
      }, typeof delay === 'number' ? delay : CONFIG.debounceMs);
    }

    async function pushNow(keepalive) {
      if (isDefaultLocal()) { state.dirty = false; return; }   // 초기 기본값은 절대 올리지 않는다
      if (state.pushing) { state.pushAgain = true; return; }
      state.pushing = true;
      if (state.pushTimer) { clearTimeout(state.pushTimer); state.pushTimer = null; }
      if (state.retryTimer) { clearTimeout(state.retryTimer); state.retryTimer = null; }
      setStatus('syncing');
      try {
        var data = options.getData();
        var stamp = (typeof data.updatedAt === 'number' && data.updatedAt > 0) ? data.updatedAt : Date.now();
        if (data.updatedAt !== stamp) {
          data.updatedAt = stamp;
          if (options.saveLocal) options.saveLocal();
        }
        var envelope = await encryptPayload(tag, { u: stamp, data: data });
        var res = await fetch(binUrl, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'X-Bin-Key': bin.key },
          body: JSON.stringify(envelope),
          cache: 'no-store',
          keepalive: keepalive !== false
        });
        if (!res.ok) throw new Error('PUT ' + res.status);
        state.dirty = false;
        state.lastSyncAt = Date.now();
        state.lastError = '';
        setStatus('synced');
      } catch (err) {
        state.lastError = String(err && err.message || err);
        state.dirty = true;
        setStatus('offline');
        if (!state.retryTimer) {
          state.retryTimer = setTimeout(function () {
            state.retryTimer = null;
            if (state.dirty) pushNow();
          }, CONFIG.retryMs);
        }
      } finally {
        state.pushing = false;
        if (state.pushAgain) {
          state.pushAgain = false;
          if (state.dirty) pushNow();
        }
      }
    }

    /* ----- 내려받기 & 충돌 해소 ----- */
    async function pullNow() {
      if (!supported()) { setStatus('offline'); return; }
      if (state.pulling || state.pushing || state.dirty) return;   // 아직 안 올라간 내 변경이 있으면 덮어쓰지 않는다
      if (typeof navigator !== 'undefined' && navigator.onLine === false) { setStatus('offline'); return; }

      state.pulling = true;
      try {
        var res = await fetch(binUrl + '?t=' + Date.now(), { cache: 'no-store' });
        if (res.status === 404) {
          // 클라우드에 아직 없음 → 지금 이 기기 데이터를 올려 시작
          state.pulling = false;
          if (isDefaultLocal()) {
            // 이 기기에 초기 기본값뿐이면 새 bin을 만들지 않는다 (사용자가 실제로 입력하면 그때 올라간다)
            state.dirty = false;
            if (!state.lastSyncAt) state.lastSyncAt = Date.now();
            setStatus('synced');
            return;
          }
          state.dirty = true;
          await pushNow();
          return;
        }
        if (!res.ok) throw new Error('GET ' + res.status);
        var rawText = await res.text();
        var parsed = null;
        var readable = false;
        try {
          parsed = await decryptPayload(tag, JSON.parse(rawText));
          readable = !!(parsed && options.validate(parsed.data));
        } catch (parseErr) {
          readable = false;
        }
        if (!readable) {
          // 클라우드 내용을 읽을 수 없음(아직 초기화 전이거나 다른 내용) → 이 기기 데이터로 다시 올려 고친다
          if (isDefaultLocal()) {
            // 이 기기 데이터도 초기 기본값뿐이면 클라우드를 덮어쓰지 않는다
            state.dirty = false;
            if (!state.lastSyncAt) state.lastSyncAt = Date.now();
            setStatus('synced');
            return;
          }
          state.pulling = false;
          state.dirty = true;
          await pushNow();
          return;
        }

        var cloudData = parsed.data;
        var cloudStamp = Number(parsed.u || cloudData.updatedAt || 0) || 0;
        var local = options.getData();
        var localStamp = (typeof local.updatedAt === 'number' && local.updatedAt > 0) ? local.updatedAt : 0;

        var decision = 'none';
        if (isDefaultLocal()) {
          // 초기 기본값(미초기화) 기기는 클라우드 내용이 있으면 무조건 내려받는다 — 날짜·시각 비교로 올리는 일 없음
          decision = 'adopt';
        } else if (!localStamp) {
          // updatedAt 이 없는 기존 기기: 내용 순위로 비교해 더 많은 기록을 살린다
          decision = compareRank(options.rank(local), options.rank(cloudData)) > 0 ? 'push' : 'adopt';
        } else if (cloudStamp > localStamp) {
          decision = 'adopt';
        } else if (localStamp > cloudStamp) {
          decision = 'push';
        }

        if (decision === 'adopt') {
          if (state.dirty) return;   // 내려받는 사이에 새 입력이 들어왔으면 다음 기회에
          options.applyRemote(cloudData, cloudStamp);
          state.lastSyncAt = Date.now();
          state.lastError = '';
          setStatus('synced');
        } else if (decision === 'push') {
          local.updatedAt = Date.now();
          if (options.saveLocal) options.saveLocal();
          state.dirty = true;
          state.pulling = false;
          await pushNow();
          return;
        } else {
          if (!state.lastSyncAt) state.lastSyncAt = Date.now();
          setStatus('synced');
        }
      } catch (err) {
        state.lastError = String(err && err.message || err);
        setStatus('offline');
      } finally {
        state.pulling = false;
      }
    }

    function flushOnHide() {
      if (state.pushTimer) { clearTimeout(state.pushTimer); state.pushTimer = null; }
      if (state.dirty && !state.pushing) pushNow(true);
    }

    function start() {
      if (state.started) return;
      state.started = true;
      setStatus('syncing');

      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') pullNow();
        else flushOnHide();
      });
      global.addEventListener('focus', function () { pullNow(); });
      global.addEventListener('pageshow', function () { pullNow(); });
      global.addEventListener('online', function () {
        setStatus('syncing');
        if (state.dirty) pushNow(); else pullNow();
      });
      global.addEventListener('offline', function () { setStatus('offline'); });
      global.addEventListener('pagehide', flushOnHide);

      state.pollTimer = setInterval(function () {
        if (document.visibilityState === 'visible' && !state.dirty && !state.pushing) pullNow();
      }, CONFIG.pollMs);

      if (!supported()) { setStatus('offline'); return; }
      pullNow();
    }

    return {
      start: start,
      schedulePush: schedulePush,
      pushNow: pushNow,
      pullNow: pullNow,
      supported: supported,
      getState: function () {
        return {
          dirty: state.dirty, pushing: state.pushing, pulling: state.pulling,
          lastSyncAt: state.lastSyncAt, lastError: state.lastError
        };
      }
    };
  }

  global.SalonCloudSync = {
    create: create,
    config: { debounceMs: CONFIG.debounceMs, pollMs: CONFIG.pollMs }
  };
})(window);
