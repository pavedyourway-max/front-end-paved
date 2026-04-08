/**
 * Shared frontend API base resolution.
 * - Local/file previews use the local backend.
 * - Any production/static host uses the Railway backend below unless overridden.
 * - Same-origin is only used when explicitly overridden.
 */
(function () {
  var hostname =
    typeof window.location !== 'undefined'
      ? String(window.location.hostname || '').toLowerCase()
      : '';

  var isFile =
    typeof window.location !== 'undefined' &&
    window.location.protocol === 'file:';

  var isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  var RAILWAY_API_URL = 'https://testing-web-testing.up.railway.app';

  var base =
    typeof window.__PAVED_API_BASE__ === 'string' && window.__PAVED_API_BASE__.trim()
      ? window.__PAVED_API_BASE__.trim()
      : (isLocal || isFile)
        ? 'http://localhost:5000'
        : RAILWAY_API_URL;

  window.API_BASE_URL = base.replace(/\/+$/, '');
})();
