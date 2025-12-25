function rN(A, Q, B) {
    let G = new A._zod.constr(Q ?? A._zod.def);
    if (!Q || B?.parent) G._zod.parent = A;
    return G
}

