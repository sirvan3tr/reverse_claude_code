function qyB() {
    let A = He1();
    return {
        name: $e1,
        sendRequest: async (Q, B) => {
            if (Q.multipartBody) {
                for (let G of Q.multipartBody.parts)
                    if (Ce1(G.body)) G.body = UyB(G.body)
            }
            return A.sendRequest(Q, B)
        }
    }
}
