function kP5({
    mode: A
}) {
    switch (A) {
        case "tool-input":
        case "tool-use":
        case "responding":
        case "thinking":
            return D2.createElement(T, {
                width: 2
            }, D2.createElement(C, {
                dimColor: !0
            }, G1.arrowDown));
        case "requesting":
            return D2.createElement(T, {
                width: 2
            }, D2.createElement(C, {
                dimColor: !0
            }, G1.arrowUp))
    }
}

