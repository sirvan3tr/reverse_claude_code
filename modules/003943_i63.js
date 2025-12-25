function i63({
    value: A,
    onChange: Q,
    onSubmit: B,
    error: G
}) {
    return z6.createElement(T, {
        flexDirection: "column"
    }, z6.createElement(C, null, "Enter the path to the directory:"), z6.createElement(T, {
        borderDimColor: !0,
        borderStyle: "round",
        marginY: 1,
        paddingLeft: 1
    }, z6.createElement(C6, {
        showCursor: !0,
        placeholder: `Directory path${G1.ellipsis}`,
        value: A,
        onChange: Q,
        onSubmit: B,
        columns: 80,
        cursorOffset: A.length,
        onChangeCursorOffset: () => {}
    })), G && z6.createElement(C, {
        color: "error"
    }, G))
}

