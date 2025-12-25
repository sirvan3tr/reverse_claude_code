function Rm5(A) {
    let Q = A.match(Nk2);
    if (!Q || Q.index === void 0) return A;
    let B = A.substring(0, Q.index),
        G = B.lastIndexOf("/");
    if (G === -1) return ".";
    return B.substring(0, G) || "/"
}

