var YtB = U((ZtB) => {
    Object.defineProperty(ZtB, "__esModule", {
        value: !0
    });
    var SBA = m8(),
        qn3 = $7(),
        Nn3 = GtB(),
        Ln3 = {
            message({
                keyword: A,
                schemaCode: Q
            }) {
                let B = A === "maxLength" ? "more" : "fewer";
                return SBA.str`must NOT have ${B} than ${Q} characters`
            },
            params: ({
                schemaCode: A
            }) => SBA._`{limit: ${A}}`
        },
        On3 = {
            keyword: ["maxLength", "minLength"],
            type: "string",
            schemaType: "number",
            $data: !0,
            error: Ln3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G,
                    it: Z
                } = A, Y = Q === "maxLength" ? SBA.operators.GT : SBA.operators.LT, J = Z.opts.unicode === !1 ? SBA._`${B}.length` : SBA._`${(0,qn3.useFunc)(A.gen,Nn3.default)}(${B})`;
                A.fail$data(SBA._`${J} ${Y} ${G}`)
            }
        };
    ZtB.default = On3
});
