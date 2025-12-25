var hKQ = U((bKQ) => {
    Object.defineProperty(bKQ, "__esModule", {
        value: !0
    });
    bKQ._makeTypedGet = bKQ._mergeOverride = bKQ._makeLayer = bKQ._makeExperiment = bKQ._makeDynamicConfig = bKQ._makeFeatureGate = void 0;
    var Kk4 = jE(),
        Vk4 = zcA(),
        Hk4 = "default";

    function RM1(A, Q, B, G) {
        var Z;
        return {
            name: A,
            details: Q,
            ruleID: (Z = B === null || B === void 0 ? void 0 : B.rule_id) !== null && Z !== void 0 ? Z : Hk4,
            __evaluation: B,
            value: G
        }
    }

    function Dk4(A, Q, B) {
        return RM1(A, Q, B, (B === null || B === void 0 ? void 0 : B.value) === !0)
    }
    bKQ._makeFeatureGate = Dk4;

    function kKQ(A, Q, B) {
        var G;
        let Z = (G = B === null || B === void 0 ? void 0 : B.value) !== null && G !== void 0 ? G : {};
        return Object.assign(Object.assign({}, RM1(A, Q, B, Z)), {
            get: hcA(A, B === null || B === void 0 ? void 0 : B.value)
        })
    }
    bKQ._makeDynamicConfig = kKQ;

    function Fk4(A, Q, B) {
        var G;
        let Z = kKQ(A, Q, B);
        return Object.assign(Object.assign({}, Z), {
            groupName: (G = B === null || B === void 0 ? void 0 : B.group_name) !== null && G !== void 0 ? G : null
        })
    }
    bKQ._makeExperiment = Fk4;

    function Ek4(A, Q, B, G) {
        var Z, Y;
        return Object.assign(Object.assign({}, RM1(A, Q, B, void 0)), {
            get: hcA(A, B === null || B === void 0 ? void 0 : B.value, G),
            groupName: (Z = B === null || B === void 0 ? void 0 : B.group_name) !== null && Z !== void 0 ? Z : null,
            __value: (Y = B === null || B === void 0 ? void 0 : B.value) !== null && Y !== void 0 ? Y : {}
        })
    }
    bKQ._makeLayer = Ek4;

    function zk4(A, Q, B, G) {
        return Object.assign(Object.assign(Object.assign({}, A), Q), {
            get: hcA(A.name, B, G)
        })
    }
    bKQ._mergeOverride = zk4;

    function hcA(A, Q, B) {
        return (G, Z) => {
            var Y;
            let J = (Y = Q === null || Q === void 0 ? void 0 : Q[G]) !== null && Y !== void 0 ? Y : null;
            if (J == null) return Z !== null && Z !== void 0 ? Z : null;
            if (Z != null && !(0, Vk4._isTypeMatch)(J, Z)) return Kk4.Log.warn(`Parameter type mismatch. '${A}.${G}' was found to be type '${typeof J}' but fallback/return type is '${typeof Z}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`), Z !== null && Z !== void 0 ? Z : null;
            return B === null || B === void 0 || B(G), J
        }
    }
    bKQ._makeTypedGet = hcA
});
