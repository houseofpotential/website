/* ความยินยอมคุกกี้ + Google Analytics (GA4) ของ H.O.P.
   - ยังไม่เลือก: แสดงแถบด้านล่าง ไม่โหลด GA ไม่สร้างคุกกี้ใด ๆ
   - กด "ยอมรับ": โหลด GA4 แล้วจำค่าไว้ในเบราว์เซอร์
   - กด "ไม่ยอมรับ": ไม่โหลด GA และจำค่าไว้
   - ปุ่ม/ลิงก์ที่มี data-hop-cookie-settings เปิดแถบนี้อีกครั้งเพื่อเปลี่ยนใจ
   แก้ข้อความในแถบได้ที่ TEXT ด้านล่าง ถ้าจะเปลี่ยนรหัส GA แก้ที่ GA_ID ที่เดียว */
(function () {
  var GA_ID = 'G-GQYJF5Z5R1';
  var KEY = 'hop_cookie_consent_v1';
  var POLICY_URL = 'https://www.baseplayhouse.co/privacy-policy';
  var TEXT = {
    title: 'เว็บไซต์นี้ใช้คุกกี้',
    body: 'เราใช้คุกกี้ของ Google Analytics เพื่อนับจำนวนผู้เข้าชมและดูว่าหน้าไหนมีประโยชน์ ข้อมูลนี้ใช้เพื่อการวิเคราะห์ภาพรวมโดยไม่ได้ระบุตัวตนของคุณโดยตรง และจะเริ่มเก็บก็ต่อเมื่อคุณกด "ยอมรับ" เท่านั้น เปลี่ยนใจได้ทุกเมื่อที่ "ตั้งค่าคุกกี้" ท้ายหน้า',
    policy: 'นโยบายความเป็นส่วนตัว',
    accept: 'ยอมรับ',
    decline: 'ไม่ยอมรับ'
  };

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  var loaded = false;
  function loadGA() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function stopGA() {
    window['ga-disable-' + GA_ID] = true;
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied' });
    }
  }

  function clearGACookies() {
    // GA เขียนคุกกี้ไว้ที่โดเมนแม่ระดับบนสุดที่เขียนได้ จึงไล่ลบทุกระดับของชื่อโดเมน
    var parts = location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) {
      var d = parts.slice(i).join('.');
      domains.push(d, '.' + d);
    }
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        domains.forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  var css =
    '#hop-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:760px;margin:0 auto;' +
    'background:#000C0F;color:#FCFBF7;border:1.5px solid rgba(252,251,247,0.18);padding:20px 22px;' +
    'font-family:Anuphan,Sora,system-ui,sans-serif;font-size:14px;line-height:1.6;box-shadow:0 12px 40px rgba(0,0,0,0.35);}' +
    '#hop-consent h2{margin:0 0 6px;font-family:Sora,Anuphan,sans-serif;font-size:16px;font-weight:700;color:#D9F467;}' +
    '#hop-consent p{margin:0;}' +
    '#hop-consent a{color:#FCFBF7;text-decoration:underline;}' +
    '#hop-consent .hc-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;}' +
    '#hop-consent button{font:inherit;font-weight:700;cursor:pointer;padding:10px 22px;border-radius:0;min-width:120px;}' +
    '#hop-consent .hc-yes{background:#D9F467;color:#000C0F;border:1.5px solid #D9F467;}' +
    '#hop-consent .hc-no{background:transparent;color:#FCFBF7;border:1.5px solid #FCFBF7;}' +
    '#hop-consent button:focus-visible{outline:2px solid #ED4724;outline-offset:2px;}' +
    '[data-hop-cookie-settings]{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer;}';

  var box = null;
  var opener = null;
  function hideBanner() {
    if (!box) return;
    box.remove();
    box = null;
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  }
  function showBanner(from) {
    if (box) return;
    opener = from || null;
    if (!document.getElementById('hop-consent-css')) {
      var st = document.createElement('style');
      st.id = 'hop-consent-css';
      st.textContent = css;
      document.head.appendChild(st);
    }
    box = document.createElement('div');
    box.id = 'hop-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-labelledby', 'hop-consent-title');
    box.innerHTML =
      '<h2 id="hop-consent-title"></h2><p><span class="hc-body"></span> <a target="_blank" rel="noopener"></a></p>' +
      '<div class="hc-row"><button type="button" class="hc-yes"></button><button type="button" class="hc-no"></button></div>';
    box.querySelector('h2').textContent = TEXT.title;
    box.querySelector('.hc-body').textContent = TEXT.body;
    var a = box.querySelector('a');
    a.textContent = TEXT.policy;
    a.href = POLICY_URL;
    var yes = box.querySelector('.hc-yes');
    var no = box.querySelector('.hc-no');
    yes.textContent = TEXT.accept;
    no.textContent = TEXT.decline;
    yes.addEventListener('click', function () {
      write('granted');
      hideBanner();
      loadGA();
    });
    no.addEventListener('click', function () {
      var wasOn = loaded;
      if (wasOn) stopGA();
      write('denied');
      hideBanner();
      clearGACookies();
      if (wasOn) location.reload();
    });
    document.body.appendChild(box);
    if (opener) yes.focus();
  }

  function init() {
    var st = document.createElement('style');
    st.id = 'hop-consent-css';
    st.textContent = css;
    document.head.appendChild(st);
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-hop-cookie-settings]');
      if (t) { e.preventDefault(); showBanner(t); }
    });
    // ซิงก์ค่ากับแท็บอื่นของเว็บเดียวกัน
    window.addEventListener('storage', function (e) {
      if (e.key !== KEY) return;
      if (e.newValue === 'granted') { hideBanner(); loadGA(); }
      else if (e.newValue === 'denied') {
        hideBanner();
        if (loaded) { stopGA(); clearGACookies(); location.reload(); }
      }
    });
    var v = read();
    if (v === 'granted') loadGA();
    else if (v !== 'denied') showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
