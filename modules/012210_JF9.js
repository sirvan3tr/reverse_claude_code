async function JF9(A) {
    let Q = () => {};

    function B() {
        let [Z, Y] = _R0.useState("validating");
        return Q = Y, JY.createElement(SK7, {
            currentStep: Z,
            sessionId: A
        })
    }
    let {
        unmount: G
    } = await c3(JY.createElement(C5, null, JY.createElement(B, null)), {
        exitOnCtrlC: !1
    });
    try {
        let Z = await Er(A, Q);
        Q("checking_out");
        let {
            branchName: Y,
            branchError: J
        } = await HHA(Z.branch);
        return {
            messages: VHA(Z.log, J),
            branchName: Y
        }
    } finally {
        G()
    }
}
