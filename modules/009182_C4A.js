function C4A({
    isError: A,
    isUnresolved: Q,
    shouldAnimate: B
}) {
    let G = $i2(B);
    return n$0.default.createElement(T, {
        minWidth: 2
    }, n$0.default.createElement(C, {
        color: Q ? void 0 : A ? "error" : "success",
        dimColor: Q
    }, !B || G || A || !Q ? yX : " "))
}
