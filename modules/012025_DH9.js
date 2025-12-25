function DH9({
    onSuccess: A
}) {
    let [Q, B] = PD.useState(null), [G, Z] = PD.useState(!0), Y = VH9(1000) && G;
    return PD.useEffect(() => {
        async function J() {
            let X = await wW7();
            B(X), Z(!1)
        }
        J()
    }, []), PD.useEffect(() => {
        if (Q?.success) A();
        else if (Q && !Q.success) {
            let J = setTimeout(() => process.exit(1), 100);
            return () => clearTimeout(J)
        }
    }, [Q, A]), PD.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        paddingLeft: 1
    }, G && Y ? PD.default.createElement(T, {
        paddingLeft: 1
    }, PD.default.createElement(b9, null), PD.default.createElement(C, null, "Checking connectivity...")) : !Q?.success && !G && PD.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, PD.default.createElement(C, {
        color: "error"
    }, "Unable to connect to Anthropic services"), PD.default.createElement(C, {
        color: "error"
    }, Q?.error), PD.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, PD.default.createElement(C, null, "Please check your internet connection and network settings."), PD.default.createElement(C, null, "Note: Claude Code might not be available in your country. Check supported countries at", " ", PD.default.createElement(C, {
        color: "suggestion"
    }, "https://anthropic.com/supported-countries")))))
}
