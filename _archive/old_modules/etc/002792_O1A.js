var O1A = U((heQ) => {
    Object.defineProperty(heQ, "__esModule", {
        value: !0
    });
    heQ.unregisterGlobal = heQ.getGlobal = heQ.registerGlobal = void 0;
    var iP8 = PeQ(),
        hZA = om1(),
        nP8 = feQ(),
        aP8 = hZA.VERSION.split(".")[0],
        lqA = Symbol.for(`opentelemetry.js.api.${aP8}`),
        iqA = iP8._globalThis;

    function oP8(A, Q, B, G = !1) {
        var Z;
        let Y = iqA[lqA] = (Z = iqA[lqA]) !== null && Z !== void 0 ? Z : {
            version: hZA.VERSION
        };
        if (!G && Y[A]) {
            let J = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${A}`);
            return B.error(J.stack || J.message), !1
        }
        if (Y.version !== hZA.VERSION) {
            let J = Error(`@opentelemetry/api: Registration of version v${Y.version} for ${A} does not match previously registered API v${hZA.VERSION}`);
            return B.error(J.stack || J.message), !1
        }
        return Y[A] = Q, B.debug(`@opentelemetry/api: Registered a global for ${A} v${hZA.VERSION}.`), !0
    }
    heQ.registerGlobal = oP8;

    function rP8(A) {
        var Q, B;
        let G = (Q = iqA[lqA]) === null || Q === void 0 ? void 0 : Q.version;
        if (!G || !(0, nP8.isCompatible)(G)) return;
        return (B = iqA[lqA]) === null || B === void 0 ? void 0 : B[A]
    }
    heQ.getGlobal = rP8;

    function sP8(A, Q) {
        Q.debug(`@opentelemetry/api: Unregistering a global for ${A} v${hZA.VERSION}.`);
        let B = iqA[lqA];
        if (B) delete B[A]
    }
    heQ.unregisterGlobal = sP8
});
