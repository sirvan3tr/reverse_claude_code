function Ro2({
    text: A,
    addMargin: Q
}) {
    let B = Q9(A, "user-memory-input"),
        G = Mo2.useMemo(() => OA7(), []);
    if (!B) return null;
    return fL.createElement(T, {
        flexDirection: "column",
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, fL.createElement(T, null, fL.createElement(C, {
        color: "remember",
        backgroundColor: "memoryBackgroundColor"
    }, "#"), fL.createElement(C, {
        backgroundColor: "memoryBackgroundColor",
        color: "text"
    }, " ", B, " ")), fL.createElement(k0, {
        height: 1
    }, fL.createElement(C, {
        dimColor: !0
    }, G)))
}
