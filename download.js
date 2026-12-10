// 好物安利下载配置 —— 每次发新版只改这个文件

window.APP_DOWNLOAD = {

  version: '1.0.27',

  date: '2026-12-11',

  size: '54.3 MB',

  apk: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.27.apk',

  sha256: '79d43221bf8d2e6d09217059b49f018bd6ae6256367298483ef8dce32bf68efc',

  changelog: '1. 新增原生设备ID统计,用户数按设备去重(卸载重装不重复)\n2. 后台新增「用户统计」看板:累计/今日/活跃设备与平台版本分布\n3. 沿用启动优化与安装包瘦身,开屏更清爽、体积更小\n4. 修复详情页回顶,保留大额券原图与「我的」页简洁布局'

};



// iOS 巨魔版配置

window.APP_DOWNLOAD_IOS = {

  version: '1.0.27',

  date: '2026-12-11',

  size: '17.4 MB',

  ipa: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.27_trollstore.ipa',

  sha256: '7657f0b63a1ab79d616999e4619af02183821f1c3ec45d58e2c5576bd871507f',

  changelog: '1. 新增原生设备ID统计,用户数按设备去重(卸载重装不重复)\n2. 后台新增「用户统计」看板:累计/今日/活跃设备与平台版本分布\n3. 沿用启动优化与安装包瘦身,开屏更清爽、体积更小\n4. 修复详情页回顶,保留大额券原图与「我的」页简洁布局'

};



// 鸿蒙版配置（HAP 托管在下载后台）

window.APP_DOWNLOAD_HARMONY = {

  version: '1.0.27',

  date: '2026-12-11',

  size: '17.7 MB',

  hap: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.27_harmony.hap',

  sha256: '19bab1e3a5f92aec1b88a6d0d2deb1d2d99a436bd2917b874edb29ce4f2846b3',

  changelog: '1. 新增原生设备ID统计,用户数按设备去重(卸载重装不重复)\n2. 后台新增「用户统计」看板:累计/今日/活跃设备与平台版本分布\n3. 沿用启动优化与安装包瘦身,开屏更清爽、体积更小\n4. 修复详情页回顶,保留大额券原图与「我的」页简洁布局'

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
