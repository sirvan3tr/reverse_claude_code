function uw1(A, Q, B) {
    let G = B && B.Blob || x7.classes.Blob,
        Z = vzA(A);
    if (Q === void 0 && G) Q = !0;
    if (Z === "data") {
        A = Z.length ? A.slice(Z.length + 1) : A;
        let Y = hQ4.exec(A);
        if (!Y) throw new Y2("Invalid URL", Y2.ERR_INVALID_URL);
        let J = Y[1],
            X = Y[2],
            I = Y[3],
            W = Buffer.from(decodeURIComponent(I), X ? "base64" : "utf8");
        if (Q) {
            if (!G) throw new Y2("Blob is not supported", Y2.ERR_NOT_SUPPORT);
            return new G([W], {
                type: J
            })
        }
        return W
    }
    throw new Y2("Unsupported protocol " + Z, Y2.ERR_NOT_SUPPORT)
}
