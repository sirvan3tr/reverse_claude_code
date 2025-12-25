function nL0({
    message: A,
    args: Q,
    onDone: B
}) {
    return I8.useEffect(() => {
        let G = setTimeout(B, 0);
        return () => clearTimeout(G)
    }, [B]), I8.createElement(T, {
        flexDirection: "column"
    }, I8.createElement(C, {
        dimColor: !0
    }, "> /resume ", Q), I8.createElement(k0, null, I8.createElement(C, null, A)))
}

