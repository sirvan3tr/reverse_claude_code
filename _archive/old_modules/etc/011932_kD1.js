function kD1(A, Q, B) {
    let G = Q?.server;
    if (G) {
        let Z = A[G] || [],
            Y = G;
        if (Z.length === 0 && B) {
            let J = B[G];
            if (J && A[J]) Z = A[J], Y = J
        }
        return Z.map((J) => ({
            ...J,
            server: B7(Y)
        }))
    }
    return Object.entries(A).flatMap(([Z, Y]) => Y.map((J) => ({
        ...J,
        server: B7(Z)
    })))
}
