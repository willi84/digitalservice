// .eleventy.js  (CommonJS shim)
require('ts-node').register({
    transpileOnly: true,
    compilerOptions: {
        module: 'NodeNext',
        esModuleInterop: true,
        allowSyntheticDefaultImports: true
    }
});

// default export shim for CommonJS
module.exports = require('./.eleventy.config.ts').default;