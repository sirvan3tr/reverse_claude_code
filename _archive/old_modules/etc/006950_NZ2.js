function NZ2({
    code: A,
    filePath: Q,
    dim: B = !1,
    skipColoring: G = !1
}) {
    let Z = lJ5(Q).slice(1),
        Y = rPA.useMemo(() => {
            let J = XIA(A);
            if (G) return J;
            try {
                if (TKA.supportsLanguage(Z)) return TKA.highlight(J, {
                    language: Z
                });
                else return k(`Language not supported while highlighting code, falling back to markdown: ${Z}`), TKA.highlight(J, {
                    language: "markdown"
                })
            } catch (X) {
                if (X instanceof Error && X.message.includes("Unknown language")) return k(`Language not supported while highlighting code, falling back to markdown: ${X}`), TKA.highlight(J, {
                    language: "markdown"
                })
            }
        }, [A, Z, G]);
    return rPA.default.createElement(C, {
        dimColor: B
    }, rPA.default.createElement(_3, null, Y ?? ""))
}
