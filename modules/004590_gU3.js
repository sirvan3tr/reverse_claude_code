function gU3(A) {
    let Q = new Map;
    if (!A || A[0] !== "?") return Q;
    A = A.slice(1);
    let B = A.split("&");
    for (let G of B) {
        let [Z, Y] = G.split("=", 2), J = Q.get(Z);
        if (J)
            if (Array.isArray(J)) J.push(Y);
            else Q.set(Z, [J, Y]);
        else Q.set(Z, Y)
    }
    return Q
}

