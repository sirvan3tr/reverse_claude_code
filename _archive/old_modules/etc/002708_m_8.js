function m_8(A) {
    k("Running AWS auth refresh command");
    let Q = iE.getInstance();
    return Q.startAuthentication(), new Promise((B) => {
        let G = b_8(A);
        G.stdout.on("data", (Z) => {
            let Y = Z.toString().trim();
            if (Y) Q.addOutput(Y), k(Y, {
                level: "debug"
            })
        }), G.stderr.on("data", (Z) => {
            let Y = Z.toString().trim();
            if (Y) Q.setError(Y), k(Y, {
                level: "error"
            })
        }), G.on("close", (Z) => {
            if (Z === 0) k("AWS auth refresh completed successfully"), Q.endAuthentication(!0), B(!0);
            else {
                let Y = V1.red("Error running awsAuthRefresh (in settings or ~/.claude.json):");
                console.error(Y), Q.endAuthentication(!1), B(!1)
            }
        })
    })
}
