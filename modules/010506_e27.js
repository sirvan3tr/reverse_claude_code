function e27(A, Q) {
    return {
        ...A,
        message: {
            ...A.message,
            content: [...A.message.content, ...Q.message.content]
        }
    }
}

