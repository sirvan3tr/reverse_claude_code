function ptA(A, Q, B) {
    return {
        output: "",
        outputHeight: 0,
        staticOutput: "",
        rows: A,
        columns: Q,
        cursorVisible: !0,
        screen: UYA(0, 0, B),
        viewport: {
            width: 0,
            height: 0
        },
        cursor: {
            x: 0,
            y: 0,
            visible: !0
        }
    }
}

