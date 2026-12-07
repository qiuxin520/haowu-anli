// 好物安利下载配置 —— 每次发新版只改这个文件
window.APP_DOWNLOAD = {
  version: '1.0.23',
  date: '2026-12-07',
  size: '58.1 MB',
  apk: 'https://github.com/qiuxin520/haowu-anli/releases/download/v1.0.23/haowuanli_1.0.23.apk',
  sha256: 'bd60a93040e0d868c3c16233f8bd4436c71a7dc703b9a4bed82acabd26c8cc2f',
  changelog: '1. 安装包瘦身：74MB→58MB，剔除无用32位库与冗余图片，下载更快\n2. 常用工具新增「分享APP」和「权限管理」两个入口\n3. 省钱助手无方案时展示酷品推荐文案，空态补充操作入口\n4. 首页新增启动预加载与瀑布流翻页预取，滑动更流畅\n5. 搜索显示速度优化，首次搜索更快'
};

// iOS 巨魔版配置
window.APP_DOWNLOAD_IOS = {
  version: '1.0.23',
  date: '2026-12-07',
  size: '21.3 MB',
  ipa: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.23_trollstore.ipa',
  sha256: 'a5a1fd92fb560866a72404bb50fb0c6e0634e05b135c5fea58b4a519f9619f7b',
  changelog: '1. 安装包瘦身，剔除冗余图片资源，下载更快\n2. 常用工具新增「分享APP」和「权限管理」两个入口\n3. 省钱助手无方案时展示酷品推荐文案\n4. 首页新增启动预加载与瀑布流翻页预取\n5. 搜索显示速度优化，缓存周期7天改3天\n6. 修复 iOS 状态栏白底白字看不清的问题'
};

// 鸿蒙版配置（HAP 托管在下载后台）
window.APP_DOWNLOAD_HARMONY = {
  version: '1.0.23',
  date: '2026-12-07',
  size: '20.9 MB',
  hap: 'https://qiuxin520.github.io/haowu-anli/dist/haowuanli_1.0.23_harmony.hap',
  sha256: 'c78012eed26da1780ccb9ebcbdbaf2c50a6c0d2e45607ec6bc6a71e57b53b0e1',
  changelog: '1. 安装包瘦身：74MB→58MB，剔除无用库与冗余图片\n2. 常用工具新增「分享APP」和「权限管理」两个入口\n3. 省钱助手无方案时展示酷品推荐文案，空态补充操作入口\n4. 首页新增启动预加载与瀑布流翻页预取\n5. 搜索显示速度优化，缓存周期7天改3天'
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
