
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-YVL4W5YR.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-J7CUUZGC.js",
      "chunk-CTWXZRVY.js"
    ],
    "route": "/catalog"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ZO76YVH7.js",
      "chunk-CTWXZRVY.js"
    ],
    "route": "/support"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U44RD4ZP.js",
      "chunk-CTWXZRVY.js"
    ],
    "route": "/user"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 2740, hash: '4e6cf50fee5874825fe5b4bbdae1208e47ba0aa4835fa0d7a53c35a14450adf7', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1319, hash: 'e1fecca8b2918b549a87304f32807d5ad54afaf67582be8a1a48377a1d8bae62', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'user/index.html': {size: 28919, hash: '194789e32f89d15c5efb8652084871cf6cef79e21c577dae1ce1a2b61b7a585a', text: () => import('./assets-chunks/user_index_html.mjs').then(m => m.default)},
    'support/index.html': {size: 29312, hash: '4a4825004fd30c097633b2b1ef585d4ce15fc76054917b6bab5c7eaff715f9a8', text: () => import('./assets-chunks/support_index_html.mjs').then(m => m.default)},
    'index.html': {size: 48384, hash: 'b1d354375f1cd6682ed71f9e3609a99ca4272fef531304a65bacdf8051d24dab', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'catalog/index.html': {size: 57162, hash: 'a17e6fb30ad2c7f06c57e1a155e869706ab0154680dc51b1c3889e000085927c', text: () => import('./assets-chunks/catalog_index_html.mjs').then(m => m.default)},
    'styles-IUDAGRKZ.css': {size: 33087, hash: '5Pl/62I7eRU', text: () => import('./assets-chunks/styles-IUDAGRKZ_css.mjs').then(m => m.default)}
  },
};
