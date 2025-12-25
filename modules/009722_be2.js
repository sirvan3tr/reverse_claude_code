function be2({
    onSelect: A,
    inputValue: Q,
    setInputValue: B,
    message: G = P07
}) {
    let Z = yI.useRef(Q);
    return yI.useEffect(() => {
        if (Q !== Z.current) {
            let Y = Q.slice(-1);
            if (jw0(Y)) B(Q.slice(0, -1)), A(T07[Y])
        }
    }, [Q, A, B]), yI.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, yI.default.createElement(T, null, yI.default.createElement(C, {
        color: "ansi:cyan"
    }, "● "), yI.default.createElement(C, {
        bold: !0
    }, G)), yI.default.createElement(T, {
        marginLeft: 2
    }, yI.default.createElement(T, {
        width: 10
    }, yI.default.createElement(C, null, yI.default.createElement(C, {
        color: "ansi:cyan"
    }, "1"), ": Bad")), yI.default.createElement(T, {
        width: 10
    }, yI.default.createElement(C, null, yI.default.createElement(C, {
        color: "ansi:cyan"
    }, "2"), ": Fine")), yI.default.createElement(T, {
        width: 10
    }, yI.default.createElement(C, null, yI.default.createElement(C, {
        color: "ansi:cyan"
    }, "3"), ": Good")), yI.default.createElement(T, null, yI.default.createElement(C, null, yI.default.createElement(C, {
        color: "ansi:cyan"
    }, "0"), ": Dismiss"))))
}
