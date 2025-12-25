function PA2(A) {
    try {
        let Q = jA().readFileSync(A, {
                encoding: "utf-8"
            }),
            B = [],
            G, Z, Y = !1,
            J = !1,
            X;
        try {
            let K = JSON.parse(Q);
            if (K.workspaceFolders) B = K.workspaceFolders;
            G = K.pid, Z = K.ideName, Y = K.transport === "ws", J = K.runningInWindows === !0, X = K.authToken
        } catch (K) {
            B = Q.split(`
`).map((V) => V.trim())
        }
        let I = A.split(x81).pop();
        if (!I) return null;
        let W = I.replace(".lock", "");
        return {
            workspaceFolders: B,
            port: parseInt(W),
            pid: G,
            ideName: Z,
            useWebSocket: Y,
            runningInWindows: J,
            authToken: X
        }
    } catch (Q) {
        return t(Q), null
    }
}
