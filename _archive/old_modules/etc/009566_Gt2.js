function Gt2({
    isFirst: A,
    children: Q
}) {
    let B = bb.useMemo(() => ({
        isQueued: !0,
        isFirst: A,
        paddingWidth: c17
    }), [A]);
    return bb.createElement(p17.Provider, {
        value: B
    }, bb.createElement(T, {
        paddingX: Bt2
    }, Q))
}
