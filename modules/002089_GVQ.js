var GVQ = U((QVQ) => {
    Object.defineProperty(QVQ, "__esModule", {
        value: !0
    });
    QVQ._makeParamStoreGetter = void 0;
    var AVQ = Gl(),
        ucA = {
            disableExposureLog: !0
        };

    function mcA(A) {
        return A == null || A.disableExposureLog === !1
    }

    function TM1(A, Q) {
        return Q != null && !(0, AVQ._isTypeMatch)(A, Q)
    }

    function kk4(A, Q) {
        return A.value
    }

    function bk4(A, Q, B) {
        if (A.getFeatureGate(Q.gate_name, mcA(B) ? void 0 : ucA).value) return Q.pass_value;
        return Q.fail_value
    }

    function fk4(A, Q, B, G) {
        let Y = A.getDynamicConfig(Q.config_name, ucA).get(Q.param_name);
        if (TM1(Y, B)) return B;
        if (mcA(G)) A.getDynamicConfig(Q.config_name);
        return Y
    }

    function hk4(A, Q, B, G) {
        let Y = A.getExperiment(Q.experiment_name, ucA).get(Q.param_name);
        if (TM1(Y, B)) return B;
        if (mcA(G)) A.getExperiment(Q.experiment_name);
        return Y
    }

    function gk4(A, Q, B, G) {
        let Y = A.getLayer(Q.layer_name, ucA).get(Q.param_name);
        if (TM1(Y, B)) return B;
        if (mcA(G)) A.getLayer(Q.layer_name).get(Q.param_name);
        return Y
    }

    function uk4(A, Q, B) {
        return (G, Z) => {
            if (Q == null) return Z;
            let Y = Q[G];
            if (Y == null || Z != null && (0, AVQ._typeOf)(Z) !== Y.param_type) return Z;
            switch (Y.ref_type) {
                case "static":
                    return kk4(Y, B);
                case "gate":
                    return bk4(A, Y, B);
                case "dynamic_config":
                    return fk4(A, Y, Z, B);
                case "experiment":
                    return hk4(A, Y, Z, B);
                case "layer":
                    return gk4(A, Y, Z, B);
                default:
                    return Z
            }
        }
    }
    QVQ._makeParamStoreGetter = uk4
});
