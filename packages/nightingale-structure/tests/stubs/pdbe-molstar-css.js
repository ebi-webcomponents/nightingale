// `pdbe-molstar/build/pdbe-molstar.css` is imported as a raw string by the
// bundler (see the package rollup config's `cssAsString`); jest has no such
// loader, so it resolves here instead, as an ES module with a default export.
module.exports = { __esModule: true, default: ".msp-plugin {}" };
