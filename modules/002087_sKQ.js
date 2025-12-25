var sKQ = U((oKQ) => {
    Object.defineProperty(oKQ, "__esModule", {
        value: !0
    });
    oKQ._resolveDeltasResponse = void 0;
    var aKQ = Gl(),
        Pk4 = 2;

    function Sk4(A, Q) {
        let B = (0, aKQ._typedJsonParse)(Q, "checksum", "DeltasEvaluationResponse");
        if (!B) return {
            hadBadDeltaChecksum: !0
        };
        let G = xk4(A, B),
            Z = yk4(G),
            Y = (0, aKQ._DJB2Object)({
                feature_gates: Z.feature_gates,
                dynamic_configs: Z.dynamic_configs,
                layer_configs: Z.layer_configs
            }, Pk4);
        if (Y !== B.checksumV2) return {
            hadBadDeltaChecksum: !0,
            badChecksum: Y,
            badMergedConfigs: Z,
            badFullResponse: B.deltas_full_response
        };
        return JSON.stringify(Z)
    }
    oKQ._resolveDeltasResponse = Sk4;

    function xk4(A, Q) {
        return Object.assign(Object.assign(Object.assign({}, A), Q), {
            feature_gates: Object.assign(Object.assign({}, A.feature_gates), Q.feature_gates),
            layer_configs: Object.assign(Object.assign({}, A.layer_configs), Q.layer_configs),
            dynamic_configs: Object.assign(Object.assign({}, A.dynamic_configs), Q.dynamic_configs)
        })
    }

    function yk4(A) {
        let Q = A;
        return _M1(A.deleted_gates, Q.feature_gates), delete Q.deleted_gates, _M1(A.deleted_configs, Q.dynamic_configs), delete Q.deleted_configs, _M1(A.deleted_layers, Q.layer_configs), delete Q.deleted_layers, Q
    }

    function _M1(A, Q) {
        A === null || A === void 0 || A.forEach((B) => {
            delete Q[B]
        })
    }
});
