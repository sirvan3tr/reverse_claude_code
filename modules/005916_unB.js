var unB = U((gnB) => {
    Object.defineProperty(gnB, "__esModule", {
        value: !0
    });
    var D61 = P3(),
        qa = D61.operators,
        F61 = {
            maximum: {
                okStr: "<=",
                ok: qa.LTE,
                fail: qa.GT
            },
            minimum: {
                okStr: ">=",
                ok: qa.GTE,
                fail: qa.LT
            },
            exclusiveMaximum: {
                okStr: "<",
                ok: qa.LT,
                fail: qa.GTE
            },
            exclusiveMinimum: {
                okStr: ">",
                ok: qa.GT,
                fail: qa.LTE
            }
        },
        pg3 = {
            message: ({
                keyword: A,
                schemaCode: Q
            }) => D61.str`must be ${F61[A].okStr} ${Q}`,
            params: ({
                keyword: A,
                schemaCode: Q
            }) => D61._`{comparison: ${F61[A].okStr}, limit: ${Q}}`
        },
        cg3 = {
            keyword: Object.keys(F61),
            type: "number",
            schemaType: "number",
            $data: !0,
            error: pg3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G
                } = A;
                A.fail$data(D61._`${B} ${F61[Q].fail} ${G} || isNaN(${B})`)
            }
        };
    gnB.default = cg3
});
