// 好物安利下载配置 —— 每次发新版只改这个文件

window.APP_DOWNLOAD = {

  version: '1.0.26',

  date: '2026-12-11',

  size: '54.2 MB',

  apk: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.26.apk',

  sha256: 'fcab0b47f27177d95600d298418956dabd7b4c6ceeadecd56d5d50e2054e271c',

  changelog: '1. 启动体验优化：去除启动白卡片与冗余加载页，开屏更清爽\n2. 安装包瘦身：图片 WebP 化 + 代码压缩，体积减少约 4MB\n3. 修复详情页点击「顶部」不回弹的问题\n4. 大额券 banner 恢复原图，去掉「我的」页多余箭头'

};



// iOS 巨魔版配置

window.APP_DOWNLOAD_IOS = {

  version: '1.0.26',

  date: '2026-12-11',

  size: '17.4 MB',

  ipa: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.26_trollstore.ipa',

  sha256: 'ea7dbaae6a5b71616433b05a335fb5bcbf7e9fbca57eb2336578d1f157cc1356',

  changelog: '1. 启动体验优化：去除启动白卡片与冗余加载页，开屏更清爽\n2. 安装包瘦身：图片 WebP 化 + 代码压缩，体积减少约 4MB\n3. 修复详情页点击「顶部」不回弹的问题\n4. 大额券 banner 恢复原图，去掉「我的」页多余箭头'

};



// 鸿蒙版配置（HAP 托管在下载后台）

window.APP_DOWNLOAD_HARMONY = {

  version: '1.0.26',

  date: '2026-12-11',

  size: '17.7 MB',

  hap: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.26_harmony.hap',

  sha256: '418ed08ad1c20f511092485ceed30d707d0e614d2538cb07b3c1c62ec8ec02c4',

  changelog: '1. 启动体验优化：去除启动白卡片与冗余加载页，开屏更清爽\n2. 安装包瘦身：图片 WebP 化 + 代码压缩，体积减少约 4MB\n3. 修复详情页点击「顶部」不回弹的问题\n4. 大额券 banner 恢复原图，去掉「我的」页多余箭头'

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
