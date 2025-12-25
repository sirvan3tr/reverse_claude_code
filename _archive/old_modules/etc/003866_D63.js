async function* D63(A) {
    let Q = new Uint8Array;
    for await (let B of A) {
        if (B == null) continue;
        let G = B instanceof ArrayBuffer ? new Uint8Array(B) : typeof B === "string" ? pLA(B) : B,
            Z = new Uint8Array(Q.length + G.length);
        Z.set(Q), Z.set(G, Q.length), Q = Z;
        let Y;
        while ((Y = NzB(Q)) !== -1) yield Q.slice(0, Y), Q = Q.slice(Y)
    }
    if (Q.length > 0) yield Q
}
