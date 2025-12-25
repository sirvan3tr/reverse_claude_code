var Ws1 = U((WTB) => {
    Object.defineProperty(WTB, "__esModule", {
        value: !0
    });
    WTB.GCPEnv = void 0;
    WTB.clear = gF3;
    WTB.getEnv = uF3;
    var ITB = dOA(),
        Gu;
    (function(A) {
        A.APP_ENGINE = "APP_ENGINE", A.KUBERNETES_ENGINE = "KUBERNETES_ENGINE", A.CLOUD_FUNCTIONS = "CLOUD_FUNCTIONS", A.COMPUTE_ENGINE = "COMPUTE_ENGINE", A.CLOUD_RUN = "CLOUD_RUN", A.NONE = "NONE"
    })(Gu || (WTB.GCPEnv = Gu = {}));
    var iOA;

    function gF3() {
        iOA = void 0
    }
    async function uF3() {
        if (iOA) return iOA;
        return iOA = mF3(), iOA
    }
    async function mF3() {
        let A = Gu.NONE;
        if (dF3()) A = Gu.APP_ENGINE;
        else if (pF3()) A = Gu.CLOUD_FUNCTIONS;
        else if (await iF3())
            if (await lF3()) A = Gu.KUBERNETES_ENGINE;
            else if (cF3()) A = Gu.CLOUD_RUN;
        else A = Gu.COMPUTE_ENGINE;
        else A = Gu.NONE;
        return A
    }

    function dF3() {
        return !!(process.env.GAE_SERVICE || process.env.GAE_MODULE_NAME)
    }

    function pF3() {
        return !!(process.env.FUNCTION_NAME || process.env.FUNCTION_TARGET)
    }

    function cF3() {
        return !!process.env.K_CONFIGURATION
    }
    async function lF3() {
        try {
            return await ITB.instance("attributes/cluster-name"), !0
        } catch (A) {
            return !1
        }
    }
    async function iF3() {
        return ITB.isAvailable()
    }
});
