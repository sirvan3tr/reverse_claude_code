var tsB = U((ssB) => {
    Object.defineProperty(ssB, "__esModule", {
        value: !0
    });
    var i61 = m8(),
        _a = i61.operators,
        n61 = {
            maximum: {
                okStr: "<=",
                ok: _a.LTE,
                fail: _a.GT
            },
            minimum: {
                okStr: ">=",
                ok: _a.GTE,
                fail: _a.LT
            },
            exclusiveMaximum: {
                okStr: "<",
                ok: _a.LT,
                fail: _a.GTE
            },
            exclusiveMinimum: {
                okStr: ">",
                ok: _a.GT,
                fail: _a.LTE
            }
        },
        Fn3 = {
            message: ({
                keyword: A,
                schemaCode: Q
            }) => i61.str`must be ${n61[A].okStr} ${Q}`,
            params: ({
                keyword: A,
                schemaCode: Q
            }) => i61._`{comparison: ${n61[A].okStr}, limit: ${Q}}`
        },
        En3 = {
            keyword: Object.keys(n61),
            type: "number",
            schemaType: "number",
            $data: !0,
            error: Fn3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G
                } = A;
                A.fail$data(i61._`${B} ${n61[Q].fail} ${G} || isNaN(${B})`)
            }
        };
    ssB.default = En3
});
