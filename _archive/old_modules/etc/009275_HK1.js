function HK1({
    param: {
        text: A
    },
    addMargin: Q
}) {
    let B = Q9(A, "bash-input");
    if (!B) return null;
    return xd.createElement(T, {
        flexDirection: "column",
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, xd.createElement(T, null, xd.createElement(C, {
        backgroundColor: "bashMessageBackgroundColor",
        color: "bashBorder"
    }, "!"), xd.createElement(C, {
        backgroundColor: "bashMessageBackgroundColor",
        color: "text"
    }, " ", B, " ")))
}
