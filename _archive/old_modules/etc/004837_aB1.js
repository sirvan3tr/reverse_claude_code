class aB1 {
    static setRequestState(A, Q, B) {
        let G = aB1.generateLibraryState(A, B);
        return Q ? `${G}${c0.RESOURCE_DELIM}${Q}` : G
    }
    static generateLibraryState(A, Q) {
        if (!A) throw YQ(hn);
        let B = {
            id: A.createNewGuid()
        };
        if (Q) B.meta = Q;
        let G = JSON.stringify(B);
        return A.base64Encode(G)
    }
    static parseRequestState(A, Q) {
        if (!A) throw YQ(hn);
        if (!Q) throw YQ(uT);
        try {
            let B = Q.split(c0.RESOURCE_DELIM),
                G = B[0],
                Z = B.length > 1 ? B.slice(1).join(c0.RESOURCE_DELIM) : c0.EMPTY_STRING,
                Y = A.base64Decode(G),
                J = JSON.parse(Y);
            return {
                userRequestState: Z || c0.EMPTY_STRING,
                libraryState: J
            }
        } catch (B) {
            throw YQ(uT)
        }
    }
}
