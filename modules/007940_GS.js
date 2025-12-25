function GS(A, Q, B, G) {
    if (A.format || A.anyOf?.some((Z) => Z.format)) {
        if (!A.anyOf) A.anyOf = [];
        if (A.format) {
            if (A.anyOf.push({
                    format: A.format,
                    ...A.errorMessage && G.errorMessages && {
                        errorMessage: {
                            format: A.errorMessage.format
                        }
                    }
                }), delete A.format, A.errorMessage) {
                if (delete A.errorMessage.format, Object.keys(A.errorMessage).length === 0) delete A.errorMessage
            }
        }
        A.anyOf.push({
            format: Q,
            ...B && G.errorMessages && {
                errorMessage: {
                    format: B
                }
            }
        })
    } else y5(A, "format", Q, B, G)
}

