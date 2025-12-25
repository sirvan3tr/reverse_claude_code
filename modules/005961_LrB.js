var LrB = U((qrB) => {
    Object.defineProperty(qrB, "__esModule", {
        value: !0
    });
    qrB.boolOrEmptySchema = qrB.topBoolOrEmptySchema = void 0;
    var Ec3 = njA(),
        zc3 = m8(),
        Cc3 = eu(),
        $c3 = {
            message: "boolean schema is false"
        };

    function Uc3(A) {
        let {
            gen: Q,
            schema: B,
            validateName: G
        } = A;
        if (B === !1) wrB(A, !1);
        else if (typeof B == "object" && B.$async === !0) Q.return(Cc3.default.data);
        else Q.assign(zc3._`${G}.errors`, null), Q.return(!0)
    }
    qrB.topBoolOrEmptySchema = Uc3;

    function wc3(A, Q) {
        let {
            gen: B,
            schema: G
        } = A;
        if (G === !1) B.var(Q, !1), wrB(A);
        else B.var(Q, !0)
    }
    qrB.boolOrEmptySchema = wc3;

    function wrB(A, Q) {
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
        (0, Ec3.reportError)(Z, $c3, void 0, Q)
    }
});
