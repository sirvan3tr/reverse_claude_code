function w_({
    title: A,
    color: Q,
    defaultTab: B,
    children: G,
    hidden: Z,
    useFullWidth: Y
}) {
    let {
        columns: J
    } = KB(), X = G.map((L) => [L.props.id ?? L.props.title, L.props.title]), I = B ? X.findIndex((L) => B === L[0]) : 0, [W, K] = LD.useState(I !== -1 ? I : 0);
    x1((L, N) => {
        if (N.tab) {
            let M = N.shift ? -1 : 1;
            K((W + X.length + M) % X.length)
        }
    }, {
        isActive: !Z
    });
    let V = "(tab to cycle)",
        H = A ? A.length + 1 : 0,
        D = X.reduce((L, [, N]) => L + (N?.length ?? 0) + 2 + 1, 0),
        F = V.length,
        E = H + D + F,
        z = Y ? Math.max(0, J - E - 2) : 0,
        $ = Y ? J - 2 : void 0;
    return LD.default.createElement(AN0.Provider, {
        value: {
            selectedTab: X[W][0],
            width: $
        }
    }, LD.default.createElement(T, {
        flexDirection: "column"
    }, !Z && LD.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, A !== void 0 && LD.default.createElement(C, {
        bold: !0,
        color: Q
    }, A), X.map(([L, N], M) => LD.default.createElement(C, {
        key: L,
        backgroundColor: Q && W === M ? Q : void 0,
        color: Q && W === M ? "inverseText" : void 0,
        bold: W === M
    }, " ", N, " ")), LD.default.createElement(C, {
        dimColor: !0
    }, LD.default.createElement(M0, {
        shortcut: "tab",
        action: "cycle",
        parens: !0
    })), z > 0 && LD.default.createElement(C, null, " ".repeat(z))), LD.default.createElement(T, {
        width: $
    }, G)))
}

