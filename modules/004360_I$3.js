function I$3(A, Q) {
    let B = Q.get("Content-Encoding");
    if (B === "gzip") {
        let G = nQ1.createGunzip();
        return A.pipe(G), G
    } else if (B === "deflate") {
        let G = nQ1.createInflate();
        return A.pipe(G), G
    }
    return A
}

