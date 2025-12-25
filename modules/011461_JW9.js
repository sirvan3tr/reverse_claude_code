var JW9 = O(() => {
    ed = Array(128).fill(void 0);
    ed.push(void 0, null, !0, !1);
    XfA = ed.length;
    YD1 = typeof TextEncoder < "u" ? new TextEncoder("utf-8") : {
        encode: () => {
            throw Error("TextEncoder not available")
        }
    }, nZ7 = typeof YD1.encodeInto === "function" ? function(A, Q) {
        return YD1.encodeInto(A, Q)
    } : function(A, Q) {
        let B = YD1.encode(A);
        return Q.set(B), {
            read: A.length,
            written: B.length
        }
    };
    GW9 = typeof TextDecoder < "u" ? new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
    }) : {
        decode: () => {
            throw Error("TextDecoder not available")
        }
    };
    if (typeof TextDecoder < "u") GW9.decode();
    QW9 = typeof FinalizationRegistry > "u" ? {
        register: () => {},
        unregister: () => {}
    } : new FinalizationRegistry((A) => n9.__wbg_bbox_free(A >>> 0)), BW9 = typeof FinalizationRegistry > "u" ? {
        register: () => {},
        unregister: () => {}
    } : new FinalizationRegistry((A) => n9.__wbg_renderedimage_free(A >>> 0)), sZ7 = typeof FinalizationRegistry > "u" ? {
        register: () => {},
        unregister: () => {}
    } : new FinalizationRegistry((A) => n9.__wbg_resvg_free(A >>> 0));
    GY7 = ZW9, YW9 = class extends tZ7 {
        constructor(A, Q) {
            if (!tO0) throw Error("Wasm has not been initialized. Call `initWasm()` function.");
            let B = Q?.font;
            if (!!B && ZY7(B)) {
                let G = {
                    ...Q,
                    font: {
                        ...B,
                        fontBuffers: void 0
                    }
                };
                super(A, JSON.stringify(G), B.fontBuffers)
            } else super(A, JSON.stringify(Q))
        }
    }
});

