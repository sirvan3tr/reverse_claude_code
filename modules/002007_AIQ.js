var AIQ = O(() => {
    HQ();
    AB();
    xO1 = {
        name: "plaintext",
        read() {
            let {
                storagePath: A
            } = SO1();
            if (jA().existsSync(A)) try {
                let Q = jA().readFileSync(A, {
                    encoding: "utf8"
                });
                return JSON.parse(Q)
            } catch (Q) {
                return null
            }
            return null
        },
        update(A) {
            try {
                let {
                    storageDir: Q,
                    storagePath: B
                } = SO1();
                if (!jA().existsSync(Q)) jA().mkdirSync(Q);
                return jA().writeFileSync(B, JSON.stringify(A), {
                    encoding: "utf8",
                    flush: !1
                }), TS4(B, 384), {
                    success: !0,
                    warning: "Warning: Storing credentials in plaintext."
                }
            } catch (Q) {
                return {
                    success: !1
                }
            }
        },
        delete() {
            let {
                storagePath: A
            } = SO1();
            if (jA().existsSync(A)) try {
                return jA().unlinkSync(A), !0
            } catch (Q) {
                return !1
            }
            return !0
        }
    }
});

