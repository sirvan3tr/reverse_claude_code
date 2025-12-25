function Ie1(A) {
    return {
        name: "agentPolicy",
        sendRequest: async (Q, B) => {
            if (!Q.agent) Q.agent = A;
            return B(Q)
        }
    }
}

