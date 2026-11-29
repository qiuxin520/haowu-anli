// 好物安利下载配置 —— 每次发新版只改这个文件
window.APP_DOWNLOAD = {
  version: '1.0.7',
  date: '2026-11-29',
  size: '63.4 MB',
  apk: 'dist/haowuanli_1.0.7.apk',
  sha256: 'ba9d3dd298d00a83e6aa85fffb2cb981a0de502077502efc13a97b96e56a0ff4',
  changelog: '修复京东频道分类无数据与商品串类目，按类目关键词返回对应商品|修复 Web/搜索热词与结果加载异常，列表更稳定|9.9包邮、限时秒杀、全网热销榜按参考站还原|详情页与店铺卡片信息优化，首页图标支持后台自定义'
};

// iOS 巨魔版配置
window.APP_DOWNLOAD_IOS = {
  version: '1.0.7',
  date: '2026-11-29',
  size: '25.7 MB',
  ipa: 'dist/haowuanli_1.0.7_trollstore.ipa',
  sha256: 'e34f976e7744a5abf6a7fca7287e8c52c894dd7ca26a6a5aa331b19a7a81a287',
  changelog: '修复京东频道分类无数据与商品串类目，按类目关键词返回对应商品\n修复 Web/搜索热词与结果加载异常，列表更稳定\n9.9包邮、限时秒杀、全网热销榜按参考站还原\n详情页与店铺卡片信息优化，首页图标支持后台自定义'
};

// 鸿蒙版配置（HAP 231MB 超 GitHub Pages 单文件上限，托管在下载后台）
window.APP_DOWNLOAD_HARMONY = {
  version: '1.0.7',
  date: '2026-11-29',
  size: '353.6 MB',
  hap: 'https://520596.xyz/api/app-release/download/1954',
  sha256: 'db4ebac99b74d22591379b7b83a68e1fc78f486d287130af081336da7537c624',
  changelog: '修复京东频道分类无数据与商品串类目，按类目关键词返回对应商品\n修复 Web/搜索热词与结果加载异常，列表更稳定\n9.9包邮、限时秒杀、全网热销榜按参考站还原\n详情页与店铺卡片信息优化，首页图标支持后台自定义'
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
