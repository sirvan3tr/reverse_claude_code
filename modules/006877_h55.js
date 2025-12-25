function h55(A) {
    return A.map((Q) => {
        if (Q.startsWith("+")) return {
            code: Q.slice(1),
            i: 0,
            type: "add",
            originalCode: Q.slice(1)
        };
        if (Q.startsWith("-")) return {
            code: Q.slice(1),
            i: 0,
            type: "remove",
            originalCode: Q.slice(1)
        };
        return {
            code: Q.slice(1),
            i: 0,
            type: "nochange",
            originalCode: Q.slice(1)
        }
    })
}

