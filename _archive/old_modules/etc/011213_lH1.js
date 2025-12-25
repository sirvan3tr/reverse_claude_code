function lH1({
    initialModel: A,
    onComplete: Q,
    onCancel: B
}) {
    let G = R_.useMemo(() => GiQ(), []),
        Z = R_.useMemo(() => {
            if (A && G.some((Y) => Y.value === A)) return A;
            return "sonnet"
        }, [A, G]);
    return R_.createElement(T, {
        flexDirection: "column"
    }, R_.createElement(T, {
        marginBottom: 1
    }, R_.createElement(C, {
        dimColor: !0
    }, "Model determines the agent's reasoning capabilities and speed.")), R_.createElement(x0, {
        options: G,
        defaultValue: Z,
        onChange: (Y) => {
            Q(Y)
        },
        onCancel: () => B ? B() : Q(A)
    }))
}
