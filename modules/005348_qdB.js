function qdB(A, Q, B, G) {
    if (Q && B) {
        var Z = Q.value.match(/^\s*/)[0],
            Y = Q.value.match(/\s*$/)[0],
            J = B.value.match(/^\s*/)[0],
            X = B.value.match(/\s*$/)[0];
        if (A) {
            var I = $dB(Z, J);
            A.value = YQ0(A.value, J, I), Q.value = V_A(Q.value, I), B.value = V_A(B.value, I)
        }
        if (G) {
            var W = UdB(Y, X);
            G.value = ZQ0(G.value, X, W), Q.value = z91(Q.value, W), B.value = z91(B.value, W)
        }
    } else if (B) {
        if (A) B.value = B.value.replace(/^\s*/, "");
        if (G) G.value = G.value.replace(/^\s*/, "")
    } else if (A && G) {
        var K = G.value.match(/^\s*/)[0],
            V = Q.value.match(/^\s*/)[0],
            H = Q.value.match(/\s*$/)[0],
            D = $dB(K, V);
        Q.value = V_A(Q.value, D);
        var F = UdB(V_A(K, D), H);
        Q.value = z91(Q.value, F), G.value = ZQ0(G.value, K, F), A.value = YQ0(A.value, K, K.slice(0, K.length - F.length))
    } else if (G) {
        var E = G.value.match(/^\s*/)[0],
            z = Q.value.match(/\s*$/)[0],
            $ = wdB(z, E);
        Q.value = z91(Q.value, $)
    } else if (A) {
        var L = A.value.match(/\s*$/)[0],
            N = Q.value.match(/^\s*/)[0],
            M = wdB(L, N);
        Q.value = V_A(Q.value, M)
    }
}

