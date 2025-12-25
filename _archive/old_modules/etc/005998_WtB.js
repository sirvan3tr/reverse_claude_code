var WtB = U((ItB) => {
    Object.defineProperty(ItB, "__esModule", {
        value: !0
    });
    var ZTA = m8(),
        Pn3 = {
            message({
                keyword: A,
                schemaCode: Q
            }) {
                let B = A === "maxProperties" ? "more" : "fewer";
                return ZTA.str`must NOT have ${B} than ${Q} properties`
            },
            params: ({
                schemaCode: A
            }) => ZTA._`{limit: ${A}}`
        },
        Sn3 = {
            keyword: ["maxProperties", "minProperties"],
            type: "object",
            schemaType: "number",
            $data: !0,
            error: Pn3,
            code(A) {
                let {
                    keyword: Q,
                    data: B,
                    schemaCode: G
                } = A, Z = Q === "maxProperties" ? ZTA.operators.GT : ZTA.operators.LT;
                A.fail$data(ZTA._`Object.keys(${B}).length ${Z} ${G}`)
            }
        };
    ItB.default = Sn3
});
