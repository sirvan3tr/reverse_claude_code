var ZeB = U((GeB) => {
    Object.defineProperty(GeB, "__esModule", {
        value: !0
    });
    var ra3 = $7(),
        sa3 = {
            keyword: "not",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    it: G
                } = A;
                if ((0, ra3.alwaysValidSchema)(G, B)) {
                    A.fail();
                    return
                }
                let Z = Q.name("valid");
                A.subschema({
                    keyword: "not",
                    compositeRule: !0,
                    createErrors: !1,
                    allErrors: !1
                }, Z), A.failResult(Z, () => A.reset(), () => A.error())
            },
            error: {
                message: "must NOT be valid"
            }
        };
    GeB.default = sa3
});
