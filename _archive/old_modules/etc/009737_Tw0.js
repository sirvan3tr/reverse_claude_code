function Tw0({
    state: A,
    handleSelect: Q,
    inputValue: B,
    setInputValue: G,
    message: Z
}) {
    if (A === "closed") return null;
    if (A === "thanks") return lkA.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, lkA.default.createElement(C, {
        color: "success"
    }, "✓ Thanks for helping make Claude better!"), lkA.default.createElement(C, {
        dimColor: !0
    }, "Use ", "/feedback", " to share detailed feedback or file a bug."));
    if (B && !jw0(B)) return null;
    return lkA.default.createElement(be2, {
        onSelect: Q,
        inputValue: B,
        setInputValue: G,
        message: Z
    })
}
