function fe0(A, Q, B) {
    if (!Q) return null;
    let G = Q.split("?")[1];
    if (!G) return null;
    let Z = G.replace(/#.*/, "").split("&").map((Y) => Y.split("=", 2)).filter((Y) => {
        let [J] = Y;
        return J === A
    }).map((Y) => {
        let [, J] = Y;
        return parseInt(J)
    });
    if (Z.length > 0 && Z[0] >= 0 && Z[0] < B) return Z[0];
    return null
}

