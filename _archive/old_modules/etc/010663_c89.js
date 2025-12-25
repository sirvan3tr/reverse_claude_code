function c89({
    context: A,
    flat: Q
} = {}) {
    let B = xV(),
        G = [];
    if (A?.readFileState) vk(A.readFileState).forEach((J) => {
        let X = A.readFileState.get(J);
        if (X && J.endsWith("/CLAUDE.md") && !B.some((I) => I.path === J)) G.push({
            path: J,
            content: X.content,
            type: "Project",
            isNested: !0
        })
    });
    let Z = [...B, ...G];
    if (Z.length === 0) return null;
    if (Q) return hW.createElement(T, {
        flexDirection: "row",
        columnGap: 1,
        flexWrap: "wrap"
    }, Z.map((J, X) => {
        let I = r3(J.path),
            W = J.isNested ? "nested" : OH0(J.type),
            K = X < Z.length - 1 ? "," : "";
        return hW.createElement(T, {
            key: X,
            flexDirection: "row",
            flexShrink: 0
        }, hW.createElement(C, null, W, " "), hW.createElement(C, {
            dimColor: !0
        }, "(", I, ")"), hW.createElement(C, null, K))
    }));
    let Y = new Map;
    return hW.createElement(T, {
        flexDirection: "column"
    }, Z.map((J, X) => {
        let I = r3(J.path),
            W = J.isNested ? "nested: " : `${OH0(J.type)}: `,
            K = J.parent ? (Y.get(J.parent) ?? 0) + 1 : 0;
        if (Y.set(J.path, K), K === 0) return hW.createElement(C, {
            key: X
        }, hW.createElement(C, {
            dimColor: !0
        }, " L "), `${W}${I}`);
        else {
            let V = "  ".repeat(K - 1);
            return hW.createElement(C, {
                key: X
            }, " ".repeat(W.length + 2), V, hW.createElement(C, {
                dimColor: !0
            }, " L "), I)
        }
    }))
}
