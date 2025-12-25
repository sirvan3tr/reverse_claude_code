var l60 = U((tlB) => {
    Object.defineProperty(tlB, "__esModule", {
        value: !0
    });
    tlB.shouldUseRule = tlB.shouldUseGroup = tlB.schemaHasRulesForType = void 0;

    function Rb3({
        schema: A,
        self: Q
    }, B) {
        let G = Q.RULES.types[B];
        return G && G !== !0 && rlB(A, G)
    }
    tlB.schemaHasRulesForType = Rb3;

    function rlB(A, Q) {
        return Q.rules.some((B) => slB(A, B))
    }
    tlB.shouldUseGroup = rlB;

    function slB(A, Q) {
        var B;
        return A[Q.keyword] !== void 0 || ((B = Q.definition.implements) === null || B === void 0 ? void 0 : B.some((G) => A[G] !== void 0))
    }
    tlB.shouldUseRule = slB
});
