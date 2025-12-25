function f8A(A) {
    return A.sort((Q, B) => {
        let G = B.modified.getTime() - Q.modified.getTime();
        if (G !== 0) return G;
        let Z = B.created.getTime() - Q.created.getTime();
        if (Z !== 0) return Z;
        return Q.created.getTime() - B.created.getTime()
    })
}
