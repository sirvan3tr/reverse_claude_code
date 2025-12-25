var p80 = U((jrB) => {
    Object.defineProperty(jrB, "__esModule", {
        value: !0
    });
    jrB.shouldUseRule = jrB.shouldUseGroup = jrB.schemaHasRulesForType = void 0;

    function _c3({
        schema: A,
        self: Q
    }, B) {
        let G = Q.RULES.types[B];
        return G && G !== !0 && RrB(A, G)
    }
    jrB.schemaHasRulesForType = _c3;

    function RrB(A, Q) {
        return Q.rules.some((B) => _rB(A, B))
    }
    jrB.shouldUseGroup = RrB;

    function _rB(A, Q) {
        var B;
        return A[Q.keyword] !== void 0 || ((B = Q.definition.implements) === null || B === void 0 ? void 0 : B.some((G) => A[G] !== void 0))
    }
    jrB.shouldUseRule = _rB
});
