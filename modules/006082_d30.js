function d30(A, Q) {
    let B = A.headers.get("WWW-Authenticate");
    if (!B) return null;
    let G = new RegExp(`${Q}=(?:"([^"]+)"|([^\\s,]+))`),
        Z = B.match(G);
    if (Z) return Z[1] || Z[2];
    return null
}
