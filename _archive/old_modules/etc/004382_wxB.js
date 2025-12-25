async function wxB(A, Q, B, G = 0) {
    let {
        request: Z,
        status: Y,
        headers: J
    } = Q, X = J.get("location");
    if (X && (Y === 300 || Y === 301 && UxB.includes(Z.method) || Y === 302 && UxB.includes(Z.method) || Y === 303 && Z.method === "POST" || Y === 307) && G < B) {
        let I = new URL(X, Z.url);
        if (Z.url = I.toString(), Y === 303) Z.method = "GET", Z.headers.delete("Content-Length"), delete Z.body;
        Z.headers.delete("Authorization");
        let W = await A(Z);
        return wxB(A, W, B, G + 1)
    }
    return Q
}
