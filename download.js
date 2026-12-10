// 好物安利下载配置 —— 每次发新版只改这个文件

window.APP_DOWNLOAD = {

  version: '1.0.25',

  date: '2026-12-10',

  size: '58.4 MB',

  apk: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.25.apk',

  sha256: '8be6dd6237e982c977a6f2d0d43f84e2da0a2156787a96a55f2f8da7ebc00c07',

  changelog: '1. 全局深色统一：首页/分类/频道/详情/收藏/启动图全面适配深色\n2. 拟态玻璃：底部导航/金刚区/工具卡/线报卡/搜索页半透明玻璃质感\n3. 新图标：牛居中、去除马头与数字水印\n4. 修复浅色模式底部黑色手势条，图标拟态更精致'

};



// iOS 巨魔版配置

window.APP_DOWNLOAD_IOS = {

  version: '1.0.25',

  date: '2026-12-10',

  size: '21.3 MB',

  ipa: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.25_trollstore.ipa',

  sha256: 'b99633c9cc1d31d7f6166fca65ba2d150cd9612c89fbd8496600a2fba704fbb7',

  changelog: '1. 全局深色统一：首页/分类/频道/详情/收藏/启动图全面适配深色\n2. 拟态玻璃：底部导航/金刚区/工具卡/线报卡/搜索页半透明玻璃质感\n3. 新图标：牛居中、去除马头与数字水印\n4. 修复浅色模式底部黑色手势条，图标拟态更精致'

};



// 鸿蒙版配置（HAP 托管在下载后台）

window.APP_DOWNLOAD_HARMONY = {

  version: '1.0.25',

  date: '2026-12-10',

  size: '20.9 MB',

  hap: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.25_harmony.hap',

  sha256: '86c0644ccb014669c3631ec0b200744c9d61e840b69e6e54fbdb9710d2f3771f',

  changelog: '1. 全局深色统一：首页/分类/频道/详情/收藏/启动图全面适配深色\n2. 拟态玻璃：底部导航/金刚区/工具卡/线报卡/搜索页半透明玻璃质感\n3. 新图标：牛居中、去除马头与数字水印\n4. 修复浅色模式底部黑色手势条，图标拟态更精致'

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

