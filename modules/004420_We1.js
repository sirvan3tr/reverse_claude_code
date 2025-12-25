function We1(A) {
    return {
        name: "tlsPolicy",
        sendRequest: async (Q, B) => {
            if (!Q.tlsSettings) Q.tlsSettings = A;
            return B(Q)
        }
    }
}

