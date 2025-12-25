var bQ2 = O(() => {
    sA5 = rA5("/");
    try {
        P31 = sA5("worker_threads").Worker
    } catch (A) {}
    eA5 = P31 ? function(A, Q, B, G, Z) {
        var Y = !1,
            J = new P31(A + tA5, {
                eval: !0
            }).on("error", function(X) {
                return Z(X, null)
            }).on("message", function(X) {
                return Z(null, X)
            }).on("exit", function(X) {
                if (X && !Y) Z(Error("exited with code " + X), null)
            });
        return J.postMessage(B, G), J.terminate = function() {
            return Y = !0, P31.prototype.terminate.call(J)
        }, J
    } : function(A, Q, B, G, Z) {
        setImmediate(function() {
            return Z(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"), null)
        });
        var Y = function() {};
        return {
            terminate: Y,
            postMessage: Y
        }
    }, D$ = Uint8Array, A2A = Uint16Array, qQ2 = Int32Array, I70 = new D$([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), W70 = new D$([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), NQ2 = new D$([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), OQ2 = LQ2(I70, 2), K70 = OQ2.b, A15 = OQ2.r;
    K70[28] = 258, A15[258] = 28;
    MQ2 = LQ2(W70, 0), RQ2 = MQ2.b, g6Z = MQ2.r, y31 = new A2A(32768);
    for (e3 = 0; e3 < 32768; ++e3) Ek = (e3 & 43690) >> 1 | (e3 & 21845) << 1, Ek = (Ek & 52428) >> 2 | (Ek & 13107) << 2, Ek = (Ek & 61680) >> 4 | (Ek & 3855) << 4, y31[e3] = ((Ek & 65280) >> 8 | (Ek & 255) << 8) >> 1;
    dTA = new D$(288);
    for (e3 = 0; e3 < 144; ++e3) dTA[e3] = 8;
    for (e3 = 144; e3 < 256; ++e3) dTA[e3] = 9;
    for (e3 = 256; e3 < 280; ++e3) dTA[e3] = 7;
    for (e3 = 280; e3 < 288; ++e3) dTA[e3] = 8;
    _Q2 = new D$(32);
    for (e3 = 0; e3 < 32; ++e3) _Q2[e3] = 5;
    jQ2 = SWA(dTA, 9, 1), TQ2 = SWA(_Q2, 5, 1), SQ2 = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"], Q15 = new D$(0), T31 = [];
    X70 = typeof TextDecoder < "u" && new TextDecoder;
    try {
        X70.decode(Q15, {
            stream: !0
        }), I15 = 1
    } catch (A) {}
    wQ2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof setTimeout == "function" ? setTimeout : function(A) {
        A()
    }
});
