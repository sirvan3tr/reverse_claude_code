var rCA = O(() => {
    WuA();
    AB();
    cY();
    GzA();
    tXQ = {
        name: "keychain",
        read() {
            try {
                let A = tc("-credentials"),
                    Q = oCA(),
                    B = xZ(`security find-generic-password -a "${Q}" -w -s "${A}"`);
                if (B) return JSON.parse(B)
            } catch (A) {
                return null
            }
            return null
        },
        update(A) {
            try {
                let Q = tc("-credentials"),
                    B = oCA(),
                    G = JSON.stringify(A),
                    Z = Buffer.from(G, "utf-8").toString("hex"),
                    Y = `add-generic-password -U -a "${B}" -s "${Q}" -X "${Z}"
`;
                if (R3A("security", ["-i"], {
                        input: Y,
                        stdio: ["pipe", "pipe", "pipe"],
                        reject: !1
                    }).exitCode !== 0) return {
                    success: !1
                };
                return {
                    success: !0
                }
            } catch (Q) {
                return {
                    success: !1
                }
            }
        },
        delete() {
            try {
                let A = tc("-credentials"),
                    Q = oCA();
                return xZ(`security delete-generic-password -a "${Q}" -s "${A}"`), !0
            } catch (A) {
                return !1
            }
        }
    }
});
