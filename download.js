// 好物安利下载配置 —— 每次发新版只改这个文件
window.APP_DOWNLOAD = {
  version: '1.0.10',
  date: '2026-11-30',
  size: '63.5 MB',
  apk: 'dist/haowuanli_1.0.10.apk',
  sha256: 'ca4101780cb4bf4caaaf2db839164d3c9fdfffeb6ae1c41646a7c070e00e94c5',
  changelog: '商品到手价与官网比价取更低|同款多券自动保留最大券，价格更稳定|线报价格智能匹配更精准|浅色背景适配深色文字|AI快捷提问定时轮换'
};

// iOS 巨魔版配置
window.APP_DOWNLOAD_IOS = {
  version: '1.0.10',
  date: '2026-11-30',
  size: '25.8 MB',
  ipa: 'dist/haowuanli_1.0.10_trollstore.ipa',
  sha256: '69cba764a920578542e20325110add3bff56b2a8c6292354e93e5960a423108a',
  changelog: '商品到手价与官网比价取更低，价格显示更准确\n同款商品多券自动保留最大券，避免价格忽高忽低\n线报价格智能匹配，数字跟计量单位不再误判为到手价\n浅色背景自动适配深色文字，新增浅灰白主题色\nAI助手快捷提问定时轮换，修复已知问题'
};

// 鸿蒙版配置（HAP 231MB 超 GitHub Pages 单文件上限，托管在下载后台）
window.APP_DOWNLOAD_HARMONY = {
  version: '1.0.10',
  date: '2026-11-30',
  size: '369.5 MB',
  hap: 'https://520596.xyz/api/app-release/download/2054',
  sha256: '9096e05d20cbbd29e46fb9b09d2e9be5eeb3180f7e06fd71f2da728e2868b55b',
  changelog: '商品到手价与官网比价取更低，价格显示更准确\n同款商品多券自动保留最大券，避免价格忽高忽低\n线报价格智能匹配，数字跟计量单位不再误判为到手价\n浅色背景自动适配深色文字，新增浅灰白主题色\nAI助手快捷提问定时轮换，修复已知问题'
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
