function So2({
    content: A
}) {
    let Q = Q9(A, "local-command-stdout"),
        B = Q9(A, "local-command-stderr");
    if (!Q && !B) return xW.createElement(k0, null, xW.createElement(C, {
        dimColor: !0
    }, XL));
    let G = [];
    if (Q?.trim()) {
        let Z = Q.trim().split(`
`);
        G.push(xW.createElement(T, {
            key: "stdout",
            flexDirection: "column"
        }, Z.map((Y, J) => xW.createElement(gk, {
            key: J
        }, xW.createElement(C, {
            color: "text"
        }, J === 0 ? "  ⎿  " : "     ", xW.createElement(_3, null, Y))))))
    }
    if (B?.trim()) {
        let Z = B.trim().split(`
`);
        G.push(xW.createElement(T, {
            key: "stderr",
            flexDirection: "column"
        }, Z.map((Y, J) => xW.createElement(gk, {
            key: J
        }, xW.createElement(C, {
            color: "error"
        }, J === 0 ? "  ⎿  " : "     ", xW.createElement(_3, null, Y))))))
    }
    return G
}
