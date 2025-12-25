var oe = U((vIQ) => {
    var aO1, oO1, rO1;
    Object.defineProperty(vIQ, "__esModule", {
        value: !0
    });
    vIQ._getInstance = vIQ._getStatsigGlobalFlag = vIQ._getStatsigGlobal = void 0;
    var dx4 = jE(),
        px4 = () => {
            return __STATSIG__ ? __STATSIG__ : DcA
        };
    vIQ._getStatsigGlobal = px4;
    var cx4 = (A) => {
        return vIQ._getStatsigGlobal()[A]
    };
    vIQ._getStatsigGlobalFlag = cx4;
    var lx4 = (A) => {
        let Q = vIQ._getStatsigGlobal();
        if (!A) {
            if (Q.instances && Object.keys(Q.instances).length > 1) dx4.Log.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key.");
            return Q.firstInstance
        }
        return Q.instances && Q.instances[A]
    };
    vIQ._getInstance = lx4;
    var e5A = "__STATSIG__",
        SIQ = typeof window < "u" ? window : {},
        xIQ = typeof global < "u" ? global : {},
        yIQ = typeof globalThis < "u" ? globalThis : {},
        DcA = (rO1 = (oO1 = (aO1 = SIQ[e5A]) !== null && aO1 !== void 0 ? aO1 : xIQ[e5A]) !== null && oO1 !== void 0 ? oO1 : yIQ[e5A]) !== null && rO1 !== void 0 ? rO1 : {
            instance: vIQ._getInstance
        };
    SIQ[e5A] = DcA;
    xIQ[e5A] = DcA;
    yIQ[e5A] = DcA
});
