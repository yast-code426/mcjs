// MCJS 镜像站 - 版本数据
// 数据来源: https://mcjs.link/ （2026-11-28 官方首页改版后快照）
//
// 官方新版排版规则：
//   1. 同一个游戏版本只占一张卡片，卡片内按引擎拆分为多个「开始游戏」按钮；
//   2. 卡片信息固定为：原始版本 / 构建版本、原作者 / 翻译、特性勾选列表；
//   3. 低版本（1.8.8 / 1.12.2 / 1.9.4 / 1.5.2 / 整合包）走镜像站 1、2、5、6、11-17；
//   4. 高版本（1.13.2 及以上）走「MCJS 高版本镜像站 H1 / H2」，另附 MCJS-R2 源站直达链接。
//
// 本文件只保留官方首页当前仍在展示的版本；
// 已从官方首页下架的废弃选项（1.6.4、1.2.5、Beta 1.7.3、Beta 1.3、Alpha 1.2.6、
// PixelClient、TuffClient 等）以及已隐藏的旧线路（旧主站 0、镜像站 3、镜像站 4）均已移除。

var SITE_UPDATED_AT = '2026-11-28';

/* ---------- 低版本镜像线路（与官方弹窗编号一致） ---------- */
var LOW_MIRRORS = [
  { name: '镜像站 11', url: 'https://1.mcjslink.144449.xyz' },
  { name: '镜像站 12', url: 'https://2.mcjslink.144449.xyz' },
  { name: '镜像站 13', url: 'https://3.mcjslink.144449.xyz' },
  { name: '镜像站 14', url: 'https://4.mcjslink.144449.xyz' },
  { name: '镜像站 15', url: 'https://5.mcjslink.144449.xyz' },
  { name: '镜像站 16', url: 'https://6.mcjslink.144449.xyz' },
  { name: '镜像站 17', url: 'https://7.mcjslink.144449.xyz' },
  { name: '镜像站 1', url: 'https://playmcjscc.pages.dev' },
  { name: '镜像站 2', url: 'https://play.mcjs.144449.xyz' },
  { name: '镜像站 5', url: 'https://mcjs-mirror.144449.xyz' },
  { name: '镜像站 6', url: 'https://mcjs-mirror-test.144449.xyz' }
];

var HIGH_MIRRORS = [
  { name: 'MCJS 高版本镜像站 H1', url: 'https://mcjs.144449.xyz' },
  { name: 'MCJS 高版本镜像站 H2', url: 'https://mcjs-beta.144449.xyz' }
];

var R2_SOURCE = 'https://mcjs-r2.pages.dev/assets/game';

/* 兼容旧代码：导出纯字符串线路表 */
var MIRROR_BASES = LOW_MIRRORS.map(function (m) { return m.url; });

function makeMirrors(path) {
  return LOW_MIRRORS.map(function (m) {
    return { name: m.name, url: m.url.replace(/\/+$/, '') + '/' + path + '/' };
  });
}

function makeHighMirrors(ver) {
  return HIGH_MIRRORS.map(function (m) {
    return { name: m.name, url: m.url.replace(/\/+$/, '') + '/' + ver };
  });
}

function r2Source(ver) {
  return R2_SOURCE + '?ver=' + ver;
}

/* 便捷构造：低版本单/多引擎卡片 */
function lowBuild(id, engine, size, path) {
  return {
    id: id,
    engine: engine,
    engineType: engine === 'JavaScript' ? 'JS' : 'WASM',
    size: size,
    path: path,
    mirrors: makeMirrors(path)
  };
}

function highBuild(id, engine, size, ver) {
  return {
    id: id,
    engine: engine,
    engineType: engine === 'JavaScript' ? 'JS' : 'WASM',
    size: size,
    path: '',
    mirrors: makeHighMirrors(ver),
    source: r2Source(ver)
  };
}

var VERSIONS = [
  /* ===== 主力版本（官方首页置顶两张卡） ===== */
  {
    id: '1.8.8',
    name: 'EaglercraftX 1.8.8',
    gameVersion: 'MC Java Edition 1.8.8',
    build: 'u53 ultimate',
    author: 'lax1dude',
    translator: 'MCJS',
    type: 'recommended',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '触屏操作', '远程联机', '**光影**（需要高性能的电脑）'],
    multiplayer: true,
    modpack: false,
    builds: [
      lowBuild('1.8.8wasm', 'WASM-GC', '9.7MB', '1.8.8wasm'),
      lowBuild('1.8.8', 'JavaScript', '21.2MB', '1.8.8')
    ]
  },
  {
    id: '1.12.2',
    name: 'Eaglercraft 1.12.2',
    gameVersion: 'MC Java Edition 1.12.2',
    build: 'u3',
    author: 'PeytonPlayz585',
    translator: 'MCJS',
    type: 'recommended',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [
      lowBuild('1.12.2wasm', 'WASM-GC', '16.3MB', '1.12.2wasm'),
      lowBuild('1.12.2', 'JavaScript', '29.8MB', '1.12.2')
    ]
  },

  /* ===== 高版本（官方首页当前在列的 1.13.2 ~ 26.3） ===== */
  {
    id: '26.3',
    name: 'Eaglercraft 26.3',
    gameVersion: 'MC Java Edition 26.3',
    build: 'u1（已停更）',
    author: 'hatrix',
    translator: 'Enchantment-Niko, o_xer',
    type: 'new-beta',
    status: 'stopped',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '触屏操作', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('26.3', 'WASM-GC', '约 75MB', '26.3')]
  },
  {
    id: '26.2',
    name: 'Eaglercraft 26.2',
    gameVersion: 'MC Java Edition 26.2',
    build: 'u2',
    author: 'o_xer',
    translator: 'Enchantment-Niko, o_xer',
    type: 'new-beta',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '触屏操作', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('26.2', 'WASM-GC', '约 70MB', '26.2')]
  },
  {
    id: '1.21.11',
    name: 'Eaglercraft 1.21.11',
    gameVersion: 'MC Java Edition 1.21.11',
    build: 'u1 beta',
    author: 'Syntaxsavy',
    translator: 'Enchantment-Niko',
    type: 'new-beta',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '触屏操作', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.21.11', 'WASM-GC', '约 40MB', '1.21.11')]
  },
  {
    id: '1.20.6',
    name: 'Eaglercraft 1.20.6',
    gameVersion: 'MC Java Edition 1.20.6',
    build: 'beta 0.1（已停更）',
    author: 'eymenwsmc',
    translator: 'Enchantment-Niko',
    type: 'new-beta',
    status: 'stopped',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.20.6', 'WASM-GC', '约 40MB', '1.20.6')]
  },
  {
    id: '1.19.4',
    name: 'Eaglercraft 1.19.4',
    gameVersion: 'MC Java Edition 1.19.4',
    build: 'u0',
    author: 'Norshare',
    translator: 'Enchantment-Niko',
    type: 'new-beta',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.19.4', 'WASM-GC', '约 50MB', '1.19.4')]
  },
  {
    id: '1.16.5',
    name: 'Eaglercraft 1.16.5',
    gameVersion: 'MC Java Edition 1.16.5',
    build: 'u3（已停更）',
    author: 'AcornDev',
    translator: 'Enchantment-Niko',
    type: 'new-beta',
    status: 'stopped',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.16.5', 'WASM-GC', '约 35MB', '1.16.5')]
  },
  {
    id: '1.15.2',
    name: 'Eaglercraft 1.15.2',
    gameVersion: 'MC Java Edition 1.15.2',
    build: 'u1',
    author: 'nuraad',
    translator: '原版全语言翻译',
    type: 'new-beta',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '触屏操作', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.15.2', 'WASM-GC', '约 35MB', '1.15.2')]
  },
  {
    id: '1.14.4',
    name: 'Eaglercraft 1.14.4',
    gameVersion: 'MC Java Edition 1.14.4',
    build: 'u1（已停更）',
    author: 'eymenwsmc',
    translator: '原版全语言翻译',
    type: 'new-beta',
    status: 'stopped',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '触屏操作', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.14.4', 'WASM-GC', '约 25MB', '1.14.4')]
  },
  {
    id: '1.13.2',
    name: 'Eaglercraft 1.13.2',
    gameVersion: 'MC Java Edition 1.13.2',
    build: 'u1（已停更）',
    author: 'arlen',
    translator: 'Enchantment-Niko',
    type: 'new-beta',
    status: 'stopped',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [highBuild('1.13.2', 'WASM-GC', '约 40MB', '1.13.2')]
  },

  /* ===== 低版本收尾两张卡 ===== */
  {
    id: '1.9.4',
    name: 'Eaglercraft 1.9.4',
    gameVersion: 'MC Java Edition 1.9.4',
    build: 'u0',
    author: 'Norshare',
    translator: 'Enchantment-Niko',
    type: 'beta',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [lowBuild('1.9.4wasm', 'WASM-GC', '11.7MB', '1.9.4wasm')]
  },
  {
    id: '1.5.2',
    name: 'Eaglercraft 1.5.2',
    gameVersion: 'MC Java Edition 1.5.2',
    build: 'SP2',
    author: 'lax1dude, ayunami2000',
    translator: 'MCJS',
    type: 'legacy',
    lang: ['简体中文', 'English'],
    features: ['简体中文', '远程联机'],
    multiplayer: true,
    modpack: false,
    builds: [lowBuild('1.5.2', 'JavaScript', '19.9MB', '1.5.2')]
  },

  /* ===== 1.6.4 Forge 模组整合包 ===== */
  {
    id: '1.6.4-forge-lite',
    name: 'Eaglercraft 1.6.4 Forge',
    subName: '"Lite" Modpack',
    gameVersion: 'MC Java Edition 1.6.4 Forge',
    build: 'release',
    author: 'lax1dude',
    translator: '暂无翻译',
    type: 'beta',
    lang: ['English'],
    features: ['“轻量”模组整合包'],
    multiplayer: true,
    modpack: true,
    builds: [lowBuild('1.6.4-forge-lite', 'WASM-GC', '25.7MB', 'modpack/lite')]
  },
  {
    id: '1.6.4-forge-tech',
    name: 'Eaglercraft 1.6.4 Forge',
    subName: '"Tech" Modpack',
    gameVersion: 'MC Java Edition 1.6.4 Forge',
    build: 'release',
    author: 'lax1dude',
    translator: '暂无翻译',
    type: 'beta',
    lang: ['English'],
    features: ['“科技”模组整合包'],
    multiplayer: true,
    modpack: true,
    builds: [lowBuild('1.6.4-forge-tech', 'WASM-GC', '28.3MB', 'modpack/tech')]
  },
  {
    id: '1.6.4-forge-skyfactory',
    name: 'Eaglercraft 1.6.4 Forge',
    subName: '"Skyfactory" Modpack',
    gameVersion: 'MC Java Edition 1.6.4 Forge',
    build: 'release',
    author: 'lax1dude',
    translator: '暂无翻译',
    type: 'beta',
    lang: ['English'],
    features: ['“天空工厂”模组整合包'],
    multiplayer: true,
    modpack: true,
    builds: [lowBuild('1.6.4-forge-skyfactory', 'WASM-GC', '26.5MB', 'modpack/skyfactory')]
  },
  {
    id: '1.6.4-forge-magic',
    name: 'Eaglercraft 1.6.4 Forge',
    subName: '"Magic" Modpack',
    gameVersion: 'MC Java Edition 1.6.4 Forge',
    build: 'release',
    author: 'lax1dude',
    translator: '暂无翻译',
    type: 'beta',
    lang: ['English'],
    features: ['“魔法”模组整合包'],
    multiplayer: true,
    modpack: true,
    builds: [lowBuild('1.6.4-forge-magic', 'WASM-GC', '30.3MB', 'modpack/magic')]
  }
];

/* 展平：build -> 可启动的版本对象（兼容旧启动逻辑） */
function getAllBuilds() {
  var out = [];
  VERSIONS.forEach(function (v) {
    (v.builds || []).forEach(function (b) {
      out.push({
        id: b.id,
        familyId: v.id,
        name: v.name,
        version: v.gameVersion + ' · ' + v.build,
        author: v.author,
        translator: v.translator,
        type: v.type,
        status: v.status,
        lang: v.lang,
        features: v.features,
        multiplayer: v.multiplayer,
        modpack: v.modpack,
        engine: b.engineType,
        engineLabel: b.engine,
        size: b.size,
        path: b.path,
        mirrors: b.mirrors,
        source: b.source || ''
      });
    });
  });
  return out;
}

function findBuild(id) {
  var all = getAllBuilds();
  for (var i = 0; i < all.length; i++) {
    if (all[i].id === id) return all[i];
  }
  return null;
}

// 暴露到全局
if (typeof window !== 'undefined') {
  window.VERSIONS = VERSIONS;
  window.MIRROR_BASES = MIRROR_BASES;
  window.LOW_MIRRORS = LOW_MIRRORS;
  window.HIGH_MIRRORS = HIGH_MIRRORS;
  window.MCJS_SITE_UPDATED_AT = SITE_UPDATED_AT;
  window.MCJS_FIND_BUILD = findBuild;
  window.MCJS_GET_BUILDS = getAllBuilds;
}
