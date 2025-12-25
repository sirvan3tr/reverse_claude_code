function M$(A, Q, B, G) {
    if (A.pattern || A.allOf?.some((Z) => Z.pattern)) {
        if (!A.allOf) A.allOf = [];
        if (A.pattern) {
            if (A.allOf.push({
                    pattern: A.pattern,
                    ...A.errorMessage && G.errorMessages && {
                        errorMessage: {
                            pattern: A.errorMessage.pattern
                        }
                    }
                }), delete A.pattern, A.errorMessage) {
                if (delete A.errorMessage.pattern, Object.keys(A.errorMessage).length === 0) delete A.errorMessage
            }
        }
        A.allOf.push({
            pattern: gT2(Q, G),
            ...B && G.errorMessages && {
                errorMessage: {
                    pattern: B
                }
            }
        })
    } else y5(A, "pattern", gT2(Q, G), B, G)
}

