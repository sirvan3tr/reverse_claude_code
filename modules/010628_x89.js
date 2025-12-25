function x89() {
    return h8A().map((A) => {
        let Q = {
            ...A
        };
        if (Q && typeof Q.error === "string") Q.error = c4A(Q.error);
        return Q
    })
}

