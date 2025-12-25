async function O11(A, Q, B) {
    if (Xa1(), A = await A, Q || (Q = GOA(A)), X83(A)) {
        if (A instanceof File && Q == null && B == null) return A;
        return k0A([await A.arrayBuffer()], Q ?? A.name, {
            type: A.type,
            lastModified: A.lastModified,
            ...B
        })
    }
    if (I83(A)) {
        let Z = await A.blob();
        return Q || (Q = new URL(A.url).pathname.split(/[\\/]/).pop()), k0A(await Wa1(Z), Q, B)
    }
    let G = await Wa1(A);
    if (!B?.type) {
        let Z = G.find((Y) => typeof Y === "object" && ("type" in Y) && Y.type);
        if (typeof Z === "string") B = {
            ...B,
            type: Z
        }
    }
    return k0A(G, Q, B)
}
