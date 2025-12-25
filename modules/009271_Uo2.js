function Uo2({
    text: A,
    thinkingMetadata: Q
}) {
    let {
        columns: B
    } = KB(), G = B - 4;
    if (!Q || Q.triggers.length === 0) return bL.createElement(C, {
        backgroundColor: "userMessageBackground",
        color: "text"
    }, "> ", A + " ");
    let Z = Q.disabled ? void 0 : dyA[Q.level],
        Y = nF0(A, Q.triggers);
    return bL.createElement(C, null, ">", " ", Y.map((J, X) => {
        if (J.isTrigger)
            if (pyA(J.text)) return bL.createElement(C, {
                key: X
            }, J.text.split("").map((W, K) => bL.createElement(C, {
                key: K,
                backgroundColor: "userMessageBackground",
                color: kHA(K, !1)
            }, W)));
            else return bL.createElement(C, {
                key: X,
                backgroundColor: "userMessageBackground",
                color: Z
            }, J.text);
        return bL.createElement(C, {
            key: X,
            backgroundColor: "userMessageBackground",
            color: "text"
        }, J.text)
    }), " ")
}
