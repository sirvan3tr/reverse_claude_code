var snB = U((rnB) => {
    Object.defineProperty(rnB, "__esModule", {
        value: !0
    });
    var fjA = P3(),
        Yu3 = {
            message({
                keyword: A,
                schemaCode: Q
            }) {
                let B = A === "maxProperties" ? "more" : "fewer";
                return fjA.str`must NOT have ${B} than ${Q} properties`
            },
            params: ({
                schemaCode: A
            }) => fjA._`{limit: ${A}}`
        },
        Ju3 = {
            keyword: ["maxProperties", "minProperties"],
            type: "object",
            schemaType: "number",
            $data: !0,
            error: Yu3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G
                } = A, Z = Q === "maxProperties" ? fjA.operators.GT : fjA.operators.LT;
                A.fail$data(fjA._`Object.keys(${B}).length ${Z} ${G}`)
            }
        };
    rnB.default = Ju3
});
