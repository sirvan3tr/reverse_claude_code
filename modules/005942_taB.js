var taB = U((saB) => {
    Object.defineProperty(saB, "__esModule", {
        value: !0
    });
    var km3 = C7(),
        bm3 = {
            keyword: "allOf",
            schemaType: "array",
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    it: G
                } = A;
                if (!Array.isArray(B)) throw Error("ajv implementation error");
                let Z = Q.name("valid");
                B.forEach((Y, J) => {
                    if ((0, km3.alwaysValidSchema)(G, Y)) return;
                    let X = A.subschema({
                        keyword: "allOf",
                        schemaProp: J
                    }, Z);
                    A.ok(Z), A.mergeEvaluated(X)
                })
            }
        };
    saB.default = bm3
});
