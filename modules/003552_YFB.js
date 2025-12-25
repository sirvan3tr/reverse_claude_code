function YFB(A, Q) {
    switch (Q) {
        case "bash":
            return `!${A}`;
        case "background":
            return `&${A}`;
        default:
            return A
    }
}

