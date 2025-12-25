function Uq0({
    content: A
}) {
    return n0.createElement(T, {
        flexDirection: "column"
    }, n0.createElement(C, {
        color: "success",
        bold: !0
    }, "Response:"), A.map((Q, B) => n0.createElement(T, {
        key: B,
        paddingLeft: 2,
        marginTop: B === 0 ? 0 : 1
    }, n0.createElement(C, null, n0.createElement(T$, null, Q.text)))))
}

