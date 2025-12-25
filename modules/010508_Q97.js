function Q97(A, Q) {
    let B = aV1(A.message.content),
        G = aV1(Q.message.content);
    return {
        ...A,
        message: {
            ...A.message,
            content: A89([...B, ...G])
        }
    }
}

