function nv2({
    onChange: A,
    options: Q,
    input: B,
    filePath: G,
    ideName: Z,
    onRejectFeedbackChange: Y
}) {
    let [J, X] = W_.useState(""), I = (K) => {
        X(K), Y?.(K)
    }, W = Q.map((K) => {
        if (K.type === "input" && Y) return {
            ...K,
            onChange: I
        };
        return K
    });
    return W_.default.createElement(T, {
        flexDirection: "column"
    }, W_.default.createElement($8, {
        dividerColor: "permission"
    }), W_.default.createElement(T, {
        marginX: 1,
        flexDirection: "column",
        gap: 1
    }, W_.default.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Opened changes in ", Z, " ⧉"), qTA() && W_.default.createElement(C, {
        dimColor: !0
    }, "Save file to continue…"), W_.default.createElement(T, {
        flexDirection: "column"
    }, W_.default.createElement(C, null, "Do you want to make this edit to", " ", W_.default.createElement(C, {
        bold: !0
    }, Pu5(G)), "?"), W_.default.createElement(x0, {
        options: W,
        onChange: (K) => {
            let V = Q.find((H) => H.value === K);
            if (V) {
                if (V.option.type === "reject") {
                    if (J.trim() === "") return;
                    A(V.option, B, J);
                    return
                }
                A(V.option, B)
            }
        },
        onCancel: () => A({
            type: "reject"
        }, B)
    }))))
}
