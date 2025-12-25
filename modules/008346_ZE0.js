function ZE0(A, Q, B, G) {
    let Z = B - Q,
        Y = A.textCallback(Q, G);
    if (Y) {
        Q += Y.length;
        while (Q < B) {
            let J = A.textCallback(Q, G);
            if (J && J.length > 0) Q += J.length, Y += J;
            else break
        }
        if (Q > B) Y = Y.slice(0, Z)
    }
    return Y ?? ""
}

