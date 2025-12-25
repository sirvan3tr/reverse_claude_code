var DtB = U((HtB) => {
    Object.defineProperty(HtB, "__esModule", {
        value: !0
    });
    var XTA = m8(),
        fn3 = {
            message({
                keyword: A,
                schemaCode: Q
            }) {
                let B = A === "maxItems" ? "more" : "fewer";
                return XTA.str`must NOT have ${B} than ${Q} items`
            },
            params: ({
                schemaCode: A
            }) => XTA._`{limit: ${A}}`
        },
        hn3 = {
            keyword: ["maxItems", "minItems"],
            type: "array",
            schemaType: "number",
            $data: !0,
            error: fn3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G
                } = A, Z = Q === "maxItems" ? XTA.operators.GT : XTA.operators.LT;
                A.fail$data(XTA._`${B}.length ${Z} ${G}`)
            }
        };
    HtB.default = hn3
});
