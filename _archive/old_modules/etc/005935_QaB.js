var QaB = U((AaB) => {
    Object.defineProperty(AaB, "__esModule", {
        value: !0
    });
    var ujA = P3(),
        Hu3 = {
            message({
                keyword: A,
                schemaCode: Q
            }) {
                let B = A === "maxItems" ? "more" : "fewer";
                return ujA.str`must NOT have ${B} than ${Q} items`
            },
            params: ({
                schemaCode: A
            }) => ujA._`{limit: ${A}}`
        },
        Du3 = {
            keyword: ["maxItems", "minItems"],
            type: "array",
            schemaType: "number",
            $data: !0,
            error: Hu3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G
                } = A, Z = Q === "maxItems" ? ujA.operators.GT : ujA.operators.LT;
                A.fail$data(ujA._`${B}.length ${Z} ${G}`)
            }
        };
    AaB.default = Du3
});
