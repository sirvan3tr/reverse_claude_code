function vm5(A) {
    return (Q, B, G, Z) => {
        let Y = ym5(A, Q, B, G, Z);
        if (Y.behavior === "deny") return Y;
        if (A === "rm" || A === "rmdir") {
            let J = Tm5(A, Q, B);
            if (J.behavior !== "passthrough") return J
        }
        if (Y.behavior === "passthrough") return Y;
        if (Y.behavior === "ask") {
            let J = Rk2[A],
                X = [];
            if (Y.blockedPath)
                if (J === "read") {
                    let I = Ah(Y.blockedPath),
                        W = TA1(I, "session");
                    if (W) X.push(W)
                } else X.push({
                    type: "addDirectories",
                    directories: [Ah(Y.blockedPath)],
                    destination: "session"
                });
            if (J === "write" || J === "create") X.push({
                type: "setMode",
                mode: "acceptEdits",
                destination: "session"
            });
            Y.suggestions = X
        }
        return Y
    }
}

