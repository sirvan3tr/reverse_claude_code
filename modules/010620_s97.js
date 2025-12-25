function s97({
    message: A,
    args: Q,
    onDone: B
}) {
    return lb.useEffect(() => {
        let G = setTimeout(B, 0);
        return () => clearTimeout(G)
    }, [B]), lb.default.createElement(T, {
        flexDirection: "column"
    }, lb.default.createElement(C, {
        dimColor: !0
    }, "> /add-dir ", Q), lb.default.createElement(k0, null, lb.default.createElement(C, null, A)))
}

