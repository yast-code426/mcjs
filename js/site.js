/* MCJS Mirror - 新版页面逻辑
 * - 按官方新版排版渲染版本卡片（一版一卡、卡内多引擎按钮）
 * - 官网式选线弹窗（镜像站 11-17 / 1,2,5,6；高版本 H1 / H2 + R2 源站）
 * - 复用 js/game.js 在页面内嵌启动，带进度、取消、新窗口回退
 */
(function () {
  'use strict';

  var grid = document.getElementById('versionGrid');
  var modal = document.getElementById('mirrorModal');
  var modalVersion = document.getElementById('modalVersion');
  var modalNote = document.getElementById('modalNote');
  var mirrorButtons = document.getElementById('mirrorButtons');
  var screen = document.getElementById('launcherScreen');
  var panel = document.getElementById('launchPanel');
  var launchText = document.getElementById('launchText');
  var launchDetail = document.getElementById('launchDetail');
  var launchProgress = document.getElementById('launchProgress');
  var cancelBtn = document.getElementById('launchCancel');
  var nameEl = document.getElementById('launcherVersionName');
  var engineEl = document.getElementById('launcherEngine');
  var newTabBtn = document.getElementById('launcherNewTab');
  var closeBtn = document.getElementById('launcherClose');

  var current = null;          // { version, build, mirror }
  var isLaunching = false;
  var LAST_LINE_KEY = 'mcjs_mirror_last_line';

  /* ===== 工具 ===== */
  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches ? el.matches(sel) : false) return el;
      el = el.parentNode;
    }
    return null;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function richFeatures(list) {
    return (list || []).map(function (f) {
      var t = esc(f).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return '<span class="feat">' + t + '</span>';
    }).join('<br />');
  }
  function buildById(version, id) {
    for (var i = 0; i < version.builds.length; i++) {
      if (version.builds[i].id === id) return version.builds[i];
    }
    return version.builds[0];
  }

  /* ===== 渲染版本卡片 ===== */
  function renderCards() {
    if (!grid) return;
    var versions = window.VERSIONS || [];
    var html = versions.map(function (v) {
      var cls = 'card' + (v.type === 'recommended' ? ' is-accent' : '') + (v.modpack ? ' is-modpack' : '');
      var title = esc(v.name);
      if (v.subName) {
        title = esc(v.name) + '<br /><span class="sub">' + esc(v.subName) + '</span>';
      }
      var builds = (v.builds || []).map(function (b) {
        return '<div class="btnplace">' +
          '<button class="btn" type="button" data-version="' + esc(v.id) + '" data-build="' + esc(b.id) + '">' +
            '开始游戏<br /><span>' + esc(b.engine) + '</span>' +
          '</button>' +
          '<p class="siz">' + esc(b.size) + '</p>' +
        '</div>';
      }).join('');
      return '<div class="' + cls + '" data-version="' + esc(v.id) + '">' +
        '<div>' +
          '<h3>' + title + '</h3>' +
          '<div class="ver">原始版本: ' + esc(v.gameVersion) + '<br />构建版本: ' + esc(v.build) + '</div>' +
          '<div class="ver">原作者: ' + esc(v.author) + '<br />翻译: ' + esc(v.translator || '暂无翻译') + '</div>' +
          '<div class="features">' + richFeatures(v.features) + '</div>' +
        '</div>' +
        '<div class="card-actions">' + builds + '</div>' +
      '</div>';
    }).join('');
    grid.innerHTML = html;
    var syncEl = document.getElementById('syncTime');
    if (syncEl) syncEl.textContent = window.MCJS_SITE_UPDATED_AT || '—';
  }

  /* ===== 选线弹窗 ===== */
  function openModal(versionId, buildId) {
    var version = (window.VERSIONS || []).filter(function (v) { return v.id === versionId; })[0];
    if (!version) return;
    var build = buildById(version, buildId);
    current = { version: version, build: build, mirror: null };
    modalVersion.textContent = version.name + ' · ' + build.engine;
    mirrorButtons.innerHTML = '';

    if (build.source) {
      /* 高版本：H1 / H2 镜像 + R2 源站 */
      modalNote.className = 'note';
      modalNote.textContent = '此版本文件较大，加载较久，请耐心等待。';
      var box = document.createElement('div');
      box.className = 'btnbox high';
      build.mirrors.forEach(function (m) {
        var b = document.createElement('a');
        b.className = 'btnb wide';
        b.href = 'javascript:void(0)';
        b.textContent = m.name;
        b.setAttribute('role', 'button');
        b.onclick = function () { startLaunch(m); };
        box.appendChild(b);
      });
      mirrorButtons.appendChild(box);
      var tip = document.createElement('p');
      tip.className = 'note';
      tip.textContent = '注：源站更新较快，适合抢先体验新版本；镜像站会延迟一天更新，以提升加载速度。';
      mirrorButtons.appendChild(tip);
      var src = document.createElement('a');
      src.className = 'source-link';
      src.href = build.source;
      src.target = '_blank';
      src.rel = 'noopener';
      src.textContent = 'MCJS-R2 源站（新窗口打开）';
      mirrorButtons.appendChild(src);
    } else {
      /* 低版本：镜像站 11-17 与 1,2,5,6 */
      modalNote.className = 'warn';
      modalNote.innerHTML = '警告：任何一个镜像站都无法保证永远在线，请<strong>及时备份存档</strong>；若出现无法访问，请切换至其它线路。';
      var g1 = document.createElement('div');
      g1.className = 'btnbox';
      build.mirrors.slice(0, 7).forEach(function (m) {
        var b1 = document.createElement('a');
        b1.className = 'btnb';
        b1.href = 'javascript:void(0)';
        b1.textContent = m.name;
        b1.setAttribute('role', 'button');
        b1.onclick = function () { startLaunch(m); };
        g1.appendChild(b1);
      });
      mirrorButtons.appendChild(g1);
      var p = document.createElement('p');
      p.className = 'note';
      p.textContent = '监测到旧的镜像站 1,2,5,6 在部分地区已不可用，为了长期使用建议优先选择镜像站 11-17。';
      mirrorButtons.appendChild(p);
      var g2 = document.createElement('div');
      g2.className = 'btnbox';
      build.mirrors.slice(7).forEach(function (m) {
        var b2 = document.createElement('a');
        b2.className = 'btnb';
        b2.href = 'javascript:void(0)';
        b2.textContent = m.name;
        b2.setAttribute('role', 'button');
        b2.onclick = function () { startLaunch(m); };
        g2.appendChild(b2);
      });
      mirrorButtons.appendChild(g2);
    }

    modal.classList.add('open');
    try { localStorage.removeItem('mcjs_nothing'); } catch (e) {}
  }

  function closeModal() {
    modal.classList.remove('open');
  }

  /* ===== 启动 ===== */
  function toLaunchVersion(build) {
    return {
      id: build.id,
      name: current.version.name,
      version: current.version.gameVersion + ' · ' + build.engine,
      author: current.version.author,
      translator: current.version.translator,
      type: current.version.type,
      status: current.version.status,
      lang: current.version.lang,
      features: current.version.features,
      multiplayer: current.version.multiplayer,
      modpack: current.version.modpack,
      engine: build.engineType,
      size: build.size,
      path: build.path,
      mirrors: build.mirrors,
      external: true
    };
  }

  /* 页面直嵌：不经 fetch，直接把官方页面放进 iframe（高版本与无 CORS 线路） */
  function nativeFrame(url, note) {
    var container = document.getElementById('gameContainer');
    if (!container) return;
    while (container.firstChild) container.removeChild(container.firstChild);
    var iframe = document.createElement('iframe');
    iframe.id = 'gameFrame';
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('allow', 'fullscreen; autoplay; camera; microphone; gamepad; xr-spatial-tracking');
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-pointer-lock allow-downloads');
    iframe.style.cssText = 'width:100%;height:100%;border:0;background:transparent;display:block;';
    iframe.onload = function () {
      launchProgress.style.width = '100%';
      launchText.textContent = '已载入，正在启动游戏…';
      launchDetail.textContent = url;
      setTimeout(function () { panel.classList.add('hidden'); }, 600);
    };
    iframe.src = url;
    container.appendChild(iframe);
    setTimeout(function () {
      if (!panel.classList.contains('hidden')) {
        launchDetail.textContent = '线路加载较慢，可点右上角「新窗口打开」直接访问：' + url;
      }
    }, 12000);
    panel.classList.remove('hidden');
    launchText.textContent = '正在加载游戏页面…';
    launchDetail.textContent = (note ? note + ' ' : '') + url;
    launchProgress.style.width = '55%';
    cancelBtn.style.display = 'inline-block';
  }

  function startLaunch(mirror) {
    if (isLaunching) return;
    closeModal();
    current.mirror = mirror;
    isLaunching = true;

    nameEl.textContent = current.version.name;
    engineEl.textContent = '· ' + current.build.engine + ' · ' + current.build.size;
    screen.classList.add('open');
    document.body.style.overflow = 'hidden';
    panel.classList.remove('hidden');
    launchText.textContent = '正在优化内存…';
    launchDetail.textContent = '线路：' + mirror.name + ' · ' + mirror.url;
    launchProgress.style.width = '0%';
    cancelBtn.style.display = 'inline-block';
    var oldRetry = panel.querySelector('.launch-retry');
    if (oldRetry) oldRetry.parentNode.removeChild(oldRetry);

    /* 高版本加载器依赖地址栏里的 ?ver=，且线路未开放 CORS，直接页面直嵌 */
    if (current.build.source) {
      isLaunching = false;
      nativeFrame(mirror.url, '高版本直连线路，文件较大请耐心等待。');
      return;
    }

    var version = toLaunchVersion(current.build);
    /* 只把本次选中的线路交给启动引擎 */
    version.mirrors = [mirror];

    function onProgress(text, pct) {
      if (text) launchText.textContent = text;
      if (typeof pct === 'number') launchProgress.style.width = Math.max(0, Math.min(100, pct)) + '%';
    }
    function onReady() {
      isLaunching = false;
      panel.classList.add('hidden');
      try { localStorage.setItem(LAST_LINE_KEY, mirror.name); } catch (e) {}
    }
    var fellBack = false;
    function onError(err) {
      isLaunching = false;
      /* 线路不支持跨域读取时，改为直接把页面放进 iframe */
      if (!fellBack) {
        fellBack = true;
        var oldIframe = document.querySelector('#gameContainer iframe');
        if (oldIframe && oldIframe.parentNode) oldIframe.parentNode.removeChild(oldIframe);
        nativeFrame(mirror.url, '该线路不支持本地缓存模式，已切换为页面直嵌。');
        return;
      }
      launchText.textContent = '启动失败';
      launchDetail.textContent = err || '请检查网络连接后重试';
      launchProgress.style.width = '0%';
      cancelBtn.style.display = 'none';
      if (!panel.querySelector('.launch-retry')) {
        var retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'launch-cancel launch-retry';
        retry.style.marginTop = '12px';
        retry.textContent = '重试';
        retry.onclick = function () {
          panel.classList.remove('hidden');
          fellBack = false;
          startLaunch(mirror);
        };
        panel.appendChild(retry);
      }
    }

    try {
      window.MCJS_GAME.launch(version, onProgress, onReady, onError, false);
    } catch (e) {
      onError('启动出错：' + (e && e.message ? e.message : e));
    }
  }

  function closeLaunch() {
    try { window.MCJS_GAME.close(); } catch (e) {}
    try { window.MCJS_GAME.cancel(); } catch (e) {}
    screen.classList.remove('open');
    document.body.style.overflow = '';
    panel.classList.remove('hidden');
    isLaunching = false;
    var iframe = document.querySelector('#gameContainer iframe');
    if (iframe && iframe.parentNode) iframe.parentNode.removeChild(iframe);
  }

  /* ===== 事件绑定 ===== */
  if (grid) {
    grid.addEventListener('click', function (e) {
      var btn = closest(e.target, '.btn');
      if (!btn) return;
      var vid = btn.getAttribute('data-version');
      var bid = btn.getAttribute('data-build');
      if (vid) openModal(vid, bid);
    });
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  cancelBtn.addEventListener('click', function () { closeLaunch(); });
  closeBtn.addEventListener('click', function () { closeLaunch(); });
  newTabBtn.addEventListener('click', function () {
    if (current && current.mirror) window.open(current.mirror.url, '_blank', 'noopener');
  });

  var clearLink = document.getElementById('clearCacheLink');
  if (clearLink) {
    clearLink.addEventListener('click', function () {
      if (window.MCJS_GAME && window.MCJS_GAME.clearCache) {
        window.MCJS_GAME.clearCache().then(function () {
          alert('本地游戏缓存已清除。');
        }, function () {
          alert('清除失败，请在浏览器设置中手动清理站点数据。');
        });
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeModal();
      else if (screen.classList.contains('open')) closeLaunch();
    }
  });

  renderCards();
})();
