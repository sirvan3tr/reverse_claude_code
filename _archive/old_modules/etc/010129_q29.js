function q29() {
    let [A, Q] = skA.useState([]), [B, G] = skA.useState(0);
    if (skA.useEffect(() => {
            let Z = _B.getSandboxViolationStore();
            return Z.subscribe((J) => {
                Q(J.slice(-10)), G(Z.getTotalCount())
            })
        }, []), !_B.isSandboxingEnabled() || kQ() === "linux") return null;
    if (B === 0) return null;
    return y$.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, y$.createElement(T, {
        marginLeft: 0
    }, y$.createElement(C, {
        color: "permission"
    }, "⧈ Sandbox blocked ", B, " total", " ", B === 1 ? "operation" : "operations")), A.map((Z, Y) => y$.createElement(T, {
        key: `${Z.timestamp.getTime()}-${Y}`,
        paddingLeft: 2
    }, y$.createElement(C, {
        dimColor: !0
    }, M09(Z.timestamp, "h:mm:ssa"), Z.command ? ` ${Z.command}:` : "", " ", Z.line))), y$.createElement(T, {
        paddingLeft: 2
    }, y$.createElement(C, {
        dimColor: !0
    }, "… showing last ", Math.min(10, A.length), " of ", B)))
}
