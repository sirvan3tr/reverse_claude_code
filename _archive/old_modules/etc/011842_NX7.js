function NX7(A) {
    let Q = /[*?[{]/,
        B = A.match(Q);
    if (!B || B.index === void 0) {
        let X = yM0(A),
            I = jD1(A);
        return {
            baseDir: X,
            relativePattern: I
        }
    }
    let G = A.slice(0, B.index),
        Z = Math.max(G.lastIndexOf("/"), G.lastIndexOf(SM0));
    if (Z === -1) return {
        baseDir: "",
        relativePattern: A
    };
    let Y = G.slice(0, Z),
        J = A.slice(Z + 1);
    if (Y === "" && Z === 0) Y = "/";
    if (kQ() === "windows" && /^[A-Za-z]:$/.test(Y)) Y = Y + SM0;
    return {
        baseDir: Y,
        relativePattern: J
    }
}
