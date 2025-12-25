async function N93(A) {
    return oYA = uFB({
        filter: (Q, B) => MEB(Q, B, A)
    }), new Promise((Q, B) => {
        if (!oYA) {
            B(Error("HTTP proxy server undefined before listen"));
            return
        }
        let G = oYA;
        G.once("error", B), G.once("listening", () => {
            let Z = G.address();
            if (Z && typeof Z === "object") G.unref(), FB(`HTTP proxy listening on localhost:${Z.port}`), Q(Z.port);
            else B(Error("Failed to get proxy server address"))
        }), G.listen(0, "127.0.0.1")
    })
}
