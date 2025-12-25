var nnB = U((inB) => {
    Object.defineProperty(inB, "__esModule", {
        value: !0
    });
    var MBA = P3(),
        rg3 = C7(),
        sg3 = lnB(),
        tg3 = {
            message({
                keyword: A,
                schemaCode: Q
            }) {
                let B = A === "maxLength" ? "more" : "fewer";
                return MBA.str`must NOT have ${B} than ${Q} characters`
            },
            params: ({
                schemaCode: A
            }) => MBA._`{limit: ${A}}`
        },
        eg3 = {
            keyword: ["maxLength", "minLength"],
            type: "string",
            schemaType: "number",
            $data: !0,
            error: tg3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G,
                    it: Z
                } = A, Y = Q === "maxLength" ? MBA.operators.GT : MBA.operators.LT, J = Z.opts.unicode === !1 ? MBA._`${B}.length` : MBA._`${(0,rg3.useFunc)(A.gen,sg3.default)}(${B})`;
                A.fail$data(MBA._`${J} ${Y} ${G}`)
            }
        };
    inB.default = eg3
});
