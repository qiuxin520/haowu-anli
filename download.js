// 好物安利下载配置 —— 每次发新版只改这个文件

window.APP_DOWNLOAD = {

  version: '1.0.28',

  date: '2026-12-11',

  size: '54.3 MB',

  apk: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.28.apk',

  sha256: '3d69b70989915f38977ccb75b68061dc15d7def7ca46f4d83ba74b836b7cc2d8',

  changelog: '1. 安全加固:更换 Android 签名证书,降低恶意替换风险\n2. 用户统计按原生设备ID去重,安装/使用人数更准确\n3. 沿用启动优化与安装包瘦身,开屏更清爽、体积更小\n4. 修复详情页回顶与「我的」页布局细节'

};



// iOS 巨魔版配置

window.APP_DOWNLOAD_IOS = {

  version: '1.0.28',

  date: '2026-12-11',

  size: '17.3 MB',

  ipa: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.28_trollstore.ipa',

  sha256: '90861edee836ecd9f73abef5b82773b65feeda0804f132964115f78685f30666',

  changelog: '1. 安全加固:更换 Android 签名证书,降低恶意替换风险\n2. 用户统计按原生设备ID去重,安装/使用人数更准确\n3. 沿用启动优化与安装包瘦身,开屏更清爽、体积更小\n4. 修复详情页回顶与「我的」页布局细节'

};



// 鸿蒙版配置（HAP 托管在下载后台）

window.APP_DOWNLOAD_HARMONY = {

  version: '1.0.28',

  date: '2026-12-11',

  size: '17.7 MB',

  hap: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.28_harmony.hap',

  sha256: '7662ec99b6291b2bcfd4072f2067a3b940870b60e4ac45f6b1157d40876c6a25',

  changelog: '1. 安全加固:更换 Android 签名证书,降低恶意替换风险\n2. 用户统计按原生设备ID去重,安装/使用人数更准确\n3. 沿用启动优化与安装包瘦身,开屏更清爽、体积更小\n4. 修复详情页回顶与「我的」页布局细节'

};



(function () {

  function bindCopy(btnId, text) {

    var btn = document.getElementById(btnId);

    if (btn) {

      if (btn.__copyBound) return;

      btn.__copyBound = true;

      btn.addEventListener('click', function () {

        navigator.clipboard.writeText(text).then(function () {

          btn.textContent = '已复制 ✓';

          setTimeout(function () { btn.textContent = '复制'; }, 1500);

        });

      });

    }

  }



  function apply() {

    var d = window.APP_DOWNLOAD;

    var ios = window.APP_DOWNLOAD_IOS;

    var harmony = window.APP_DOWNLOAD_HARMONY;

    var isIOS = !!document.querySelector('a[data-dl-ios]');

    var isHarmony = !!document.querySelector('a[data-dl-harmony]');

    var cur = isHarmony ? harmony : (isIOS ? ios : d);



    // 所有 data-dl 占位链接指向 APK

    document.querySelectorAll('a[data-dl]').forEach(function (a) {

      a.href = d.apk;

      a.setAttribute('download', '好物安利_' + d.version + '.apk');

    });

    // 所有 data-dl-ios 占位链接指向 IPA

    document.querySelectorAll('a[data-dl-ios]').forEach(function (a) {

      a.href = ios.ipa;

      a.setAttribute('download', '好物安利_' + ios.version + '_巨魔版.ipa');

    });

    // 所有 data-dl-harmony 占位链接指向 HAP（后台地址，download 属性指定扩展名）

    document.querySelectorAll('a[data-dl-harmony]').forEach(function (a) {

      a.href = harmony.hap;

      a.setAttribute('download', '好物安利_' + harmony.version + '_鸿蒙版.hap');

    });

    // 填充信息字段（元素不存在则跳过）

    var set = function (id, v) {

      var el = document.getElementById(id);

      if (el) el.textContent = v;

    };

    // 安卓

    set('d-version', 'v' + d.version);

    set('d-size', d.size);

    set('d-date', d.date);

    set('k-version', 'v' + d.version);

    set('k-size', d.size);

    set('k-date', d.date);

    set('k-sha', d.sha256);

    // iOS

    set('i-version', 'v' + ios.version);

    set('i-size', ios.size);

    set('i-date', ios.date);

    set('i-sha', ios.sha256);

    // 鸿蒙

    set('h-version', 'v' + harmony.version);

    set('h-size', harmony.size);

    set('h-date', harmony.date);

    set('h-sha', harmony.sha256);

    // 通用（当前页面按平台取值）

    set('v-name', 'v' + cur.version);

    set('dl-meta', '当前最新 v' + cur.version + ' · ' + cur.size + ' · 更新于 ' + cur.date);

    set('changelog-box', '本次更新内容\n' + cur.changelog);

    set('changelog-list', cur.changelog);

    // SHA-256 复制按钮

    bindCopy('copy-sha', cur.sha256);

  }

  // 暴露给外部重新渲染（index.html 拿到后台实时版本后会再调一次）

  window.__applyDownload = apply;

  if (document.readyState === 'loading') {

    document.addEventListener('DOMContentLoaded', apply);

  } else {

    apply();

  }

})();


/* DOWNLOAD_STAT_PING_V1 下载次数统计：像素 img 打点，跨域不受 CORS 限制，不阻塞直链下载 */
(function () {
  var STAT = 'https://520596.xyz/api/app-release/stat';
  function ping(platform) {
    try {
      var img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = STAT + '?platform=' + encodeURIComponent(platform) + '&t=' + Date.now();
    } catch (e) {}
  }
  function bind(sel, platform) {
    document.querySelectorAll(sel).forEach(function (a) {
      if (a.__statBound) return;
      a.__statBound = true;
      a.addEventListener('click', function () { ping(platform); });
    });
  }
  function applyStat() {
    bind('a[data-dl]', 'android');
    bind('a[data-dl-ios]', 'ios');
    bind('a[data-dl-harmony]', 'harmony');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyStat);
  } else {
    applyStat();
  }
})();


/* WECHAT_GUIDE_V1 微信/QQ 内拦截直链并引导用浏览器打开（静态源码不含可点直链） */
(function () {
  var ua = navigator.userAgent || '';
  var inWechat = /MicroMessenger/i.test(ua);
  var inQQ = /QQ\//i.test(ua) || /MQQBrowser/i.test(ua);
  if (!inWechat && !inQQ) return;

  var SEL = 'a[data-dl],a[data-dl-ios],a[data-dl-harmony]';

  function isDl(node) {
    return node && node.nodeType === 1 && (
      node.hasAttribute('data-dl') || node.hasAttribute('data-dl-ios') || node.hasAttribute('data-dl-harmony'));
  }
  function closestDl(node) {
    while (node && node !== document) {
      if (isDl(node)) return node;
      node = node.parentNode;
    }
    return null;
  }

  // apply() 与后台覆盖都会写真实 href，这里统一抹掉
  function scrub() {
    var list = document.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var real = a.getAttribute('href') || '';
      if (real && real !== '#' && real !== '#wechat-guide' && real.indexOf('javascript:') !== 0) {
        a.setAttribute('data-real-href', real);
      }
      a.setAttribute('href', '#wechat-guide');
      a.removeAttribute('download');
      a.setAttribute('data-wx-guide', '1');
    }
  }

  var origApply = window.__applyDownload;
  if (typeof origApply === 'function') {
    window.__applyDownload = function () { origApply(); scrub(); };
  }

  // 捕获阶段拦截：阻止直链跳转，也避免统计打点误触发
  document.addEventListener('click', function (e) {
    if (closestDl(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      showGuide();
    }
  }, true);

  function injectCss() {
    if (document.getElementById('wx-guide-style')) return;
    var s = document.createElement('style');
    s.id = 'wx-guide-style';
    s.textContent = [
      '#wx-guide-mask{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483646;background:rgba(17,19,23,.72);',
      'display:flex;align-items:center;justify-content:center;padding:24px;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}',
      '#wx-guide-card{width:100%;max-width:320px;box-sizing:border-box;background:#fff;border-radius:20px;padding:28px 20px 22px;',
      'box-shadow:0 20px 60px rgba(0,0,0,.3);text-align:center;color:#1f2329;position:relative}',
      '#wx-guide-card h3{margin:0 0 6px;font-size:20px;font-weight:800}',
      '#wx-guide-card p{margin:8px 0;color:#6b7280;font-size:14px;line-height:1.7}',
      '#wx-guide-arrow{font-size:34px;line-height:1;color:#ff6a2b;animation:wxguideBob 1.2s ease-in-out infinite}',
      '@keyframes wxguideBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}',
      '#wx-guide-copy{margin-top:18px;width:100%;padding:12px;border:0;border-radius:999px;background:#ff6a2b;',
      'color:#fff;font-size:15px;font-weight:700;cursor:pointer}',
      '#wx-guide-close{margin-top:12px;background:none;border:0;color:#9ca3af;font-size:13px;cursor:pointer}',
      '#wx-guide-card .wx-tip{background:#fff7f2;border:1px solid #ffe0cd;border-radius:12px;padding:10px 12px;',
      'margin-top:14px;font-size:13px;color:#9a3412;text-align:left}'
    ].join('');
    document.head.appendChild(s);
  }

  function showGuide() {
    var mask = document.getElementById('wx-guide-mask');
    if (mask) { mask.style.display = 'flex'; return; }
    injectCss();
    mask = document.createElement('div');
    mask.id = 'wx-guide-mask';
    mask.innerHTML =
      '<div id="wx-guide-card">' +
        '<div style="position:absolute;top:-2px;right:16px;font-size:30px;color:#ff6a2b">↗</div>' +
        '<div id="wx-guide-arrow">☝</div>' +
        '<h3>请在浏览器中打开</h3>' +
        '<p>微信 / QQ 内无法直接下载安装包<br>请点击右上角 <b>· · ·</b> → <b>在浏览器中打开</b></p>' +
        '<div class="wx-tip">若右上角没有菜单，可点下方按钮复制链接，粘贴到手机浏览器打开本页面下载。</div>' +
        '<button id="wx-guide-copy" type="button">复制本页面链接</button>' +
        '<button id="wx-guide-close" type="button">继续浏览页面</button>' +
      '</div>';
    document.body.appendChild(mask);

    document.getElementById('wx-guide-copy').addEventListener('click', function () {
      var url = location.href.split('#')[0];
      var btn = this;
      function done() { btn.textContent = '已复制 ✓ 请粘贴到浏览器打开'; }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { btn.textContent = '复制失败，请手动复制地址栏网址'; }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, fallback);
      } else {
        fallback();
      }
    });
    document.getElementById('wx-guide-close').addEventListener('click', function () {
      mask.style.display = 'none';
    });
  }

  scrub();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { scrub(); });
  } else {
    scrub();
  }
})();
