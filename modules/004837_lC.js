async function lC(A, Q, B) {
    if (typeof A === "string") return A;
    else return A({
        clientId: Q,
        tokenEndpoint: B
    })
}
