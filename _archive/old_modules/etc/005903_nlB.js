var nlB = U((llB) => {
    Object.defineProperty(llB, "__esModule", {
        value: !0
    });
    llB.boolOrEmptySchema = llB.topBoolOrEmptySchema = void 0;
    var Fb3 = MjA(),
        Eb3 = P3(),
        zb3 = au(),
        Cb3 = {
            message: "boolean schema is false"
        };

    function $b3(A) {
        let {
            gen: Q,
            schema: B,
            validateName: G
        } = A;
        if (B === !1) clB(A, !1);
        else if (typeof B == "object" && B.$async === !0) Q.return(zb3.default.data);
        else Q.assign(Eb3._`${G}.errors`, null), Q.return(!0)
    }
    llB.topBoolOrEmptySchema = $b3;

    function Ub3(A, Q) {
        let {
            gen: B,
            schema: G
        } = A;
        if (G === !1) B.var(Q, !1), clB(A);
        else B.var(Q, !0)
    }
    llB.boolOrEmptySchema = Ub3;

    function clB(A, Q) {
        let {
            gen: B,
            data: G
        } = A, Z = {
            gen: B,
            keyword: "false schema",
            data: G,
            schema: !1,
            schemaCode: !1,
            schemaValue: !1,
            params: {},
            it: A
        };
        (0, Fb3.reportError)(Z, Cb3, void 0, Q)
    }
});
