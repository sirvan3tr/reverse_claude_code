function j60(A) {
    let Q = wIA(A),
        B = Q === null || Q === void 0 ? void 0 : Q.method;
    if (!B) throw Error("Schema is missing a method literal");
    let G = spB(B);
    if (typeof G !== "string") throw Error("Schema method literal must be a string");
    return G
}

