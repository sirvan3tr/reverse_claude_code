async function L93(A) {
    return z0A = rFB({
        filter: (Q, B) => MEB(Q, B, A)
    }), new Promise((Q, B) => {
        if (!z0A) {
            B(Error("SOCKS proxy server undefined before listen"));
            return
        }
        z0A.listen(0, "127.0.0.1").then((G) => {
            z0A?.unref(), Q(G)
        }).catch(B)
    })
}
