function qo2({
    addMargin: A,
    param: {
        text: Q
    },
    thinkingMetadata: B
}) {
    let {
        columns: G
    } = KB();
    if (!Q) return t(Error("No content found in user prompt message")), null;
    let Z = Q.trim();
    return MU0.default.createElement(T, {
        flexDirection: "column",
        marginTop: A ? 1 : 0,
        width: G - 4
    }, MU0.default.createElement(Uo2, {
        text: Z,
        thinkingMetadata: B
    }))
}
