function vlQ() {
    let A = Qi(),
        Q = jlQ();
    if (A) {
        SQ.defaults.proxy = !1;
        let B = xlQ(A);
        SQ.interceptors.request.use((G) => {
            if (G.url && XrA(G.url))
                if (Q) G.httpsAgent = Q, G.httpAgent = Q;
                else delete G.httpsAgent, delete G.httpAgent;
            else G.httpsAgent = B, G.httpAgent = B;
            return G
        }), JrA(ylQ(A))
    } else if (Q) {
        SQ.defaults.httpsAgent = Q;
        let B = Cg1();
        if (B.dispatcher) JrA(B.dispatcher)
    }
}

