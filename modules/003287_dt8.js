function dt8(A) {
    switch (A.type) {
        case "stdout":
            return A.content === "";
        case "cursorMove":
            return A.x === 0 && A.y === 0;
        case "clear":
            return A.count === 0;
        default:
            return !1
    }
}

