var iaB = U((laB) => {
    Object.defineProperty(laB, "__esModule", {
        value: !0
    });
    var Mm3 = C7(),
        Rm3 = {
            keyword: "not",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    it: G
                } = A;
                if ((0, Mm3.alwaysValidSchema)(G, B)) {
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
    laB.default = Rm3
});
