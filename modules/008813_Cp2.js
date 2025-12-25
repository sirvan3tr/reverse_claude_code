async function Cp2(A, Q, B = 0) {
    let G = _b(),
        Z = jA(),
        Y = uvA(G, A);
    if (!Z.existsSync(G.locks)) Z.mkdirSync(G.locks);
    if (As()) {
        let X = 0,
            I = B + 1,
            W = B > 0 ? 1000 : 100,
            K = B > 0 ? 5000 : 500;
        while (X < I) {
            if (await Dp2(A, Y, async () => {
                    try {
                        await Q()
                    } catch (H) {
                        throw t(H instanceof Error ? H : Error(String(H))), H
                    }
                })) return n("tengu_version_lock_acquired", {
                is_pid_based: !0,
                is_lifetime_lock: !1,
                attempts: X + 1
            }), !0;
            if (X++, X < I) {
                let H = Math.min(W * Math.pow(2, X - 1), K);
                await new Promise((D) => setTimeout(D, H))
            }
        }
        return n("tengu_version_lock_failed", {
            is_pid_based: !0,
            is_lifetime_lock: !1,
            attempts: I
        }), CW1(A, Error("Lock held by another process")), !1
    }
    let J = null;
    try {
        try {
            J = await $W1.default.lock(A, {
                stale: sC0,
                retries: {
                    retries: B,
                    minTimeout: B > 0 ? 1000 : 100,
                    maxTimeout: B > 0 ? 5000 : 500
                },
                lockfilePath: Y,
                onCompromised: (X) => {
                    k(`NON-FATAL: Version lock was compromised during operation: ${X.message}`, {
                        level: "info"
                    })
                }
            })
        } catch (X) {
            return n("tengu_version_lock_failed", {
                is_pid_based: !1,
                is_lifetime_lock: !1
            }), CW1(A, X), !1
        }
        try {
            return await Q(), n("tengu_version_lock_acquired", {
                is_pid_based: !1,
                is_lifetime_lock: !1
            }), !0
        } catch (X) {
            throw t(X instanceof Error ? X : Error(String(X))), X
        }
    } finally {
        if (J) await J()
    }
}

