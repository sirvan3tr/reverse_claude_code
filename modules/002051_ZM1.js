var ZM1 = U((sIQ) => {
    Object.defineProperty(sIQ, "__esModule", {
        value: !0
    });
    sIQ._createLayerParameterExposure = sIQ._createConfigExposure = sIQ._mapExposures = sIQ._createGateExposure = sIQ._isExposureEvent = void 0;
    var aIQ = "statsig::config_exposure",
        oIQ = "statsig::gate_exposure",
        rIQ = "statsig::layer_exposure",
        GM1 = (A, Q, B, G, Z) => {
            if (B.bootstrapMetadata) G.bootstrapMetadata = B.bootstrapMetadata;
            return {
                eventName: A,
                user: Q,
                value: null,
                metadata: Uy4(B, G),
                secondaryExposures: Z,
                time: Date.now()
            }
        },
        Ey4 = ({
            eventName: A
        }) => {
            return A === oIQ || A === aIQ || A === rIQ
        };
    sIQ._isExposureEvent = Ey4;
    var zy4 = (A, Q, B) => {
        var G, Z, Y;
        let J = {
            gate: Q.name,
            gateValue: String(Q.value),
            ruleID: Q.ruleID
        };
        if (((G = Q.__evaluation) === null || G === void 0 ? void 0 : G.version) != null) J.configVersion = Q.__evaluation.version;
        return GM1(oIQ, A, Q.details, J, wcA((Y = (Z = Q.__evaluation) === null || Z === void 0 ? void 0 : Z.secondary_exposures) !== null && Y !== void 0 ? Y : [], B))
    };
    sIQ._createGateExposure = zy4;

    function wcA(A, Q) {
        return A.map((B) => {
            if (typeof B === "string") return (Q !== null && Q !== void 0 ? Q : {})[B];
            return B
        }).filter((B) => B != null)
    }
    sIQ._mapExposures = wcA;
    var Cy4 = (A, Q, B) => {
        var G, Z, Y, J;
        let X = {
            config: Q.name,
            ruleID: Q.ruleID
        };
        if (((G = Q.__evaluation) === null || G === void 0 ? void 0 : G.version) != null) X.configVersion = Q.__evaluation.version;
        if (((Z = Q.__evaluation) === null || Z === void 0 ? void 0 : Z.passed) != null) X.rulePassed = String(Q.__evaluation.passed);
        return GM1(aIQ, A, Q.details, X, wcA((J = (Y = Q.__evaluation) === null || Y === void 0 ? void 0 : Y.secondary_exposures) !== null && J !== void 0 ? J : [], B))
    };
    sIQ._createConfigExposure = Cy4;
    var $y4 = (A, Q, B, G) => {
        var Z, Y, J, X;
        let I = Q.__evaluation,
            W = ((Z = I === null || I === void 0 ? void 0 : I.explicit_parameters) === null || Z === void 0 ? void 0 : Z.includes(B)) === !0,
            K = "",
            V = (Y = I === null || I === void 0 ? void 0 : I.undelegated_secondary_exposures) !== null && Y !== void 0 ? Y : [];
        if (W) K = (J = I.allocated_experiment_name) !== null && J !== void 0 ? J : "", V = I.secondary_exposures;
        let H = {
            config: Q.name,
            parameterName: B,
            ruleID: Q.ruleID,
            allocatedExperiment: K,
            isExplicitParameter: String(W)
        };
        if (((X = Q.__evaluation) === null || X === void 0 ? void 0 : X.version) != null) H.configVersion = Q.__evaluation.version;
        return GM1(rIQ, A, Q.details, H, wcA(V, G))
    };
    sIQ._createLayerParameterExposure = $y4;
    var Uy4 = (A, Q) => {
        if (Q.reason = A.reason, A.lcut) Q.lcut = String(A.lcut);
        if (A.receivedAt) Q.receivedAt = String(A.receivedAt);
        return Q
    }
});
