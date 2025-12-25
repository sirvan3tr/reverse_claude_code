async function n_8() {
    try {
        if (!jA().existsSync(zi)) jA().mkdirSync(zi);
        if (!jA().existsSync(vsQ)) {
            let Q = {
                name: "claude-local",
                version: "0.0.1",
                private: !0
            };
            jA().writeFileSync(vsQ, JSON.stringify(Q, null, 2), {
                encoding: "utf8",
                flush: !1
            })
        }
        let A = bqA(zi, "claude");
        if (!jA().existsSync(A)) {
            let Q = `#!/bin/bash
exec "${zi}/node_modules/.bin/claude" "$@"`;
            jA().writeFileSync(A, Q, {
                encoding: "utf8",
                flush: !1
            }), await WQ("chmod", ["+x", A])
        }
        return !0
    } catch (A) {
        return t(A instanceof Error ? A : Error(String(A))), !1
    }
}
