function Sa5({
    answers: A
}) {
    return bX.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, bX.createElement(T, {
        flexDirection: "row"
    }, bX.createElement(C, {
        color: pM("default")
    }, yX, " "), bX.createElement(C, null, "User answered Claude's questions:")), bX.createElement(k0, null, bX.createElement(T, {
        flexDirection: "column"
    }, Object.entries(A).map(([Q, B]) => bX.createElement(C, {
        key: Q,
        color: "inactive"
    }, "· ", Q, " → ", B)))))
}
