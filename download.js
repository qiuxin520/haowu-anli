// 好物安利下载配置 —— 每次发新版只改这个文件
window.APP_DOWNLOAD = {
  version: '1.0.17',
  date: '2026-12-04',
  size: '59.0 MB',
  apk: 'dist/haowuanli_1.0.17.apk',
  sha256: 'bfbc9edf41ebd47124464970c337d68db3d81ca51238215cf088bf443384fe90',
  changelog: '安装包瘦身约10MB，首屏加载更快|修复下拉刷新等待过久，断网底部导航一致|修复小箭头显示异常，详情页与搜索更稳定'
};

// iOS 巨魔版配置
window.APP_DOWNLOAD_IOS = {
  version: '1.0.17',
  date: '2026-12-04',
  size: '32.6 MB',
  ipa: 'https://520596.xyz/api/app-release/download/2303',
  sha256: '6821e15a4937f6d6d2cf083cfd3e6c08a1f727df850d83d7836f1f60ac8d8453',
  changelog: '安装包瘦身约10MB，首屏加载更快\n修复下拉刷新等待过久，断网底部导航一致\n修复小箭头显示异常，详情页与搜索更稳定'
};

// 鸿蒙版配置（HAP 231MB 超 GitHub Pages 单文件上限，托管在下载后台）
window.APP_DOWNLOAD_HARMONY = {
  version: '1.0.17',
  date: '2026-12-04',
  size: '49.5 MB',
  hap: 'https://520596.xyz/api/app-release/download/2353',
  sha256: 'a2f6c5700e8f788732c00d50527883ee8383b831fc517ca0612e062006970b54',
  changelog: '安装包瘦身约10MB，首屏加载更快\n修复下拉刷新等待过久，断网底部导航一致\n修复小箭头显示异常，详情页与搜索更稳定'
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
