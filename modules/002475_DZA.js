var DZA = O(() => {
    e2();
    Eg1();
    Q0();
    HQ();
    dj = W0(() => {
        let A = {};
        if (process.env.CLAUDE_CODE_CLIENT_CERT) try {
            A.cert = jA().readFileSync(process.env.CLAUDE_CODE_CLIENT_CERT, {
                encoding: "utf8"
            }), k("mTLS: Loaded client certificate from CLAUDE_CODE_CLIENT_CERT")
        } catch (Q) {
            k(`mTLS: Failed to load client certificate: ${Q}`, {
                level: "error"
            })
        }
        if (process.env.CLAUDE_CODE_CLIENT_KEY) try {
            A.key = jA().readFileSync(process.env.CLAUDE_CODE_CLIENT_KEY, {
                encoding: "utf8"
            }), k("mTLS: Loaded client key from CLAUDE_CODE_CLIENT_KEY")
        } catch (Q) {
            k(`mTLS: Failed to load client key: ${Q}`, {
                level: "error"
            })
        }
        if (process.env.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE) A.passphrase = process.env.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE, k("mTLS: Using client key passphrase");
        if (Object.keys(A).length === 0) return;
        return A
    }), jlQ = W0(() => {
        let A = dj();
        if (!A) return;
        let Q = {
            ...A,
            keepAlive: !0
        };
        return k("mTLS: Creating HTTPS agent with custom certificates"), new ED8(Q)
    })
});

