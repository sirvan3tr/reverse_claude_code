function qs5(A) {
    if (HDA(A)) {
        let Q = A.indexOf(" ");
        if (Q === -1) return {
            commandName: A.slice(1),
            args: ""
        };
        return {
            commandName: A.slice(1, Q),
            args: A.slice(Q + 1)
        }
    }
    return null
}

