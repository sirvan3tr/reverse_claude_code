function SyB(A = "x-ms-client-request-id") {
    return {
        name: "setClientRequestIdPolicy",
        async sendRequest(Q, B) {
            if (!Q.headers.has(A)) Q.headers.set(A, Q.requestId);
            return B(Q)
        }
    }
}

