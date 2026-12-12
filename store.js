/* JUNO HAIR Myeongdong — on-device statement store.

   The static (GitHub Pages) build has no server, so the signed statements live
   in this browser only, in IndexedDB. Nothing written here leaves the device:
   the signature images are far larger than localStorage's ~5 MB cap allows,
   which is why IndexedDB (hundreds of statements) is used instead.

   The API mirrors the mini-app's Flask routes so app.js works unchanged:
     JunoStore.list({limit, offset}) -> {ok, records, count, total, offset}
     JunoStore.get(id)               -> {ok, record}
     JunoStore.add(rec)              -> {ok, id, total_treatment, ...}
     JunoStore.remove(id)            -> {ok, deleted}
     JunoStore.count()               -> {ok, total}
*/
(function (global) {
  'use strict';

  var DB_NAME = 'juno-statement';
  var DB_VERSION = 1;
  var STORE = 'records';
  var PAYMENT_KEYS = ['regular', 'premium', 'package'];

  var dbPromise = null;
  var persistAsked = false;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!global.indexedDB) { reject(new Error('no_indexeddb')); return; }
      var req;
      try { req = global.indexedDB.open(DB_NAME, DB_VERSION); }
      catch (err) { reject(err); return; }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          var os = db.createObjectStore(STORE, { keyPath: 'id' });
          os.createIndex('created_at', 'created_at');
        }
      };
      req.onsuccess = function () {
        var db = req.result;
        db.onversionchange = function () { try { db.close(); } catch (e) {} dbPromise = null; };
        resolve(db);
      };
      req.onerror = function () { reject(req.error || new Error('idb_open_failed')); };
      req.onblocked = function () { reject(new Error('idb_blocked')); };
    });
    return dbPromise;
  }

  function askToPersist() {
    if (persistAsked) return;
    persistAsked = true;
    try {
      var st = global.navigator && global.navigator.storage;
      if (st && st.persist) {
        var p = st.persist();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) {}
  }

  function num(value) {
    var n = Math.round(Number(value) || 0);
    return n > 0 ? n : 0;
  }

  function rowsTotal(rows) {
    var total = 0;
    for (var i = 0; i < (rows || []).length; i++) {
      if (rows[i] && typeof rows[i] === 'object') total += num(rows[i].after);
    }
    return total;
  }

  function isImage(value, prefix, limit) {
    return typeof value === 'string' && value.indexOf(prefix) === 0 && value.length <= limit;
  }

  function newId() {
    var c = global.crypto;
    if (c && c.randomUUID) return c.randomUUID().replace(/-/g, '');
    return Date.now().toString(16) + Math.random().toString(16).slice(2, 10);
  }

  function nowIso() {
    try { return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'); }
    catch (e) { return ''; }
  }

  function summary(record) {
    return {
      id: record.id,
      created_at: record.created_at,
      customer: record.customer,
      designer: record.designer,
      membership: record.membership,
      lang: record.lang,
      visit_date: record.visit_date,
      total_treatment: record.total_treatment,
      total_payment: record.total_payment,
      thumb: record.thumb || null
    };
  }

  function fail(error) {
    return Promise.reject(new Error(error || 'failed'));
  }

  /* Read `limit` summaries from the newest, skipping `offset`. */
  function list(options) {
    options = options || {};
    var limit = Math.max(1, Math.min(parseInt(options.limit, 10) || 20, 20));
    var offset = Math.max(0, parseInt(options.offset, 10) || 0);

    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, 'readonly');
        var os = tx.objectStore(STORE);
        var out = [];
        var skipped = 0;
        var cursorReq = os.index('created_at').openCursor(null, 'prev');
        cursorReq.onsuccess = function () {
          var cursor = cursorReq.result;
          if (!cursor || out.length >= limit) return;
          if (skipped < offset) { skipped += 1; cursor.continue(); return; }
          out.push(summary(cursor.value));
          cursor.continue();
        };
        cursorReq.onerror = function () { reject(cursorReq.error || new Error('idb_read_failed')); };
        tx.oncomplete = function () { resolve(out); };
        tx.onerror = function () { reject(tx.error || new Error('idb_tx_failed')); };
      });
    }).then(function (records) {
      return openDB().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE, 'readonly');
          var countReq = tx.objectStore(STORE).count();
          countReq.onsuccess = function () {
            resolve({ ok: true, records: records, count: records.length, total: countReq.result || 0, offset: offset });
          };
          countReq.onerror = function () { reject(countReq.error || new Error('idb_count_failed')); };
        });
      });
    });
  }

  function get(id) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, 'readonly');
        var req = tx.objectStore(STORE).get(String(id));
        req.onsuccess = function () {
          var record = req.result;
          if (!record) { reject(new Error('not_found')); return; }
          resolve({ ok: true, record: { id: record.id, created_at: record.created_at, thumb: record.thumb || null, payload: record.payload } });
        };
        req.onerror = function () { reject(req.error || new Error('idb_read_failed')); };
      });
    });
  }

  function add(input) {
    var data = input || {};
    var customer = String(data.customer || data.signName || '').trim().slice(0, 80);
    /* the name may be written by hand instead of typed; that drawing is the name */
    var customerDrawing = isImage(data.customerDrawing, 'data:image/png;base64,', 600000) ? data.customerDrawing : null;
    if (!customer && !customerDrawing) return fail('customer_required');

    var signature = isImage(data.signature, 'data:image/png;base64,', 2000000) ? data.signature : null;
    if (!signature) return fail('signature_required');
    var thumb = isImage(data.thumb, 'data:image/jpeg;base64,', 120000) ? data.thumb : null;

    var rows1 = Array.isArray(data.rows1) ? data.rows1 : [];
    var rows2 = Array.isArray(data.rows2) ? data.rows2 : [];
    var paymentsIn = data.payments && typeof data.payments === 'object' ? data.payments : {};
    var payments = {};
    PAYMENT_KEYS.forEach(function (k) { payments[k] = num(paymentsIn[k]); });

    var totalTreatment = rowsTotal(rows1) + rowsTotal(rows2);
    var totalPayment = payments.regular + payments.premium + payments.package;

    var id = newId();
    var createdAt = nowIso();

    var payload = {
      customer: customer,
      designer: String(data.designer || '').trim().slice(0, 80),
      membership: String(data.membership || 'none').slice(0, 20),
      lang: String(data.lang || 'ko').slice(0, 8),
      date: String(data.date || '').slice(0, 20),
      rows1: rows1,
      rows2: rows2,
      payments: payments,
      memo: String(data.memo || '').slice(0, 2000),
      memoMode: String(data.memoMode || 'text').slice(0, 8),
      memoDrawing: isImage(data.memoDrawing, 'data:image/png;base64,', 2000000) ? data.memoDrawing : null,
      customerMode: customerDrawing ? 'draw' : 'text',
      customerDrawing: customerDrawing,
      designerMode: String(data.designerMode || 'text').slice(0, 8),
      designerDrawing: isImage(data.designerDrawing, 'data:image/png;base64,', 600000) ? data.designerDrawing : null,
      ack: !!data.ack,
      signName: String(data.signName || customer).trim().slice(0, 80),
      signature: signature,
      totalTreatment: totalTreatment,
      totalPayment: totalPayment,
      savedAt: createdAt,
      id: id
    };

    var record = {
      id: id,
      created_at: createdAt,
      customer: customer,
      designer: payload.designer,
      membership: payload.membership,
      lang: payload.lang,
      visit_date: payload.date,
      total_treatment: totalTreatment,
      total_payment: totalPayment,
      thumb: thumb,
      payload: payload
    };

    askToPersist();

    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(record);
        tx.oncomplete = function () {
          resolve({ ok: true, id: id, total_treatment: totalTreatment, total_payment: totalPayment, created_at: createdAt });
        };
        tx.onerror = function () { reject(tx.error || new Error('idb_write_failed')); };
        tx.onabort = function () { reject(tx.error || new Error('idb_write_aborted')); };
      });
    });
  }

  function remove(id) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, 'readwrite');
        var os = tx.objectStore(STORE);
        var key = String(id);
        var found = false;
        var getReq = os.get(key);
        getReq.onsuccess = function () {
          found = !!getReq.result;
          if (found) os.delete(key);
        };
        getReq.onerror = function () { reject(getReq.error || new Error('idb_read_failed')); };
        tx.oncomplete = function () {
          if (!found) { reject(new Error('not_found')); return; }
          resolve({ ok: true, deleted: key });
        };
        tx.onerror = function () { reject(tx.error || new Error('idb_delete_failed')); };
      });
    });
  }

  function count() {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var req = db.transaction(STORE, 'readonly').objectStore(STORE).count();
        req.onsuccess = function () { resolve({ ok: true, total: req.result || 0 }); };
        req.onerror = function () { reject(req.error || new Error('idb_count_failed')); };
      });
    });
  }

  global.JunoStore = {
    list: list,
    get: get,
    add: add,
    remove: remove,
    count: count
  };
})(typeof window !== 'undefined' ? window : globalThis);
