async function eC0() {
    let A = _b();
    if (!process.execPath.includes(A.versions)) return;
    try {
        let Q = Rb(process.execPath),
            B = uvA(A, Q),
            G = jA();
        if (!G.existsSync(A.locks)) G.mkdirSync(A.locks);
        if (!G.existsSync(Q)) {
            k(`Cannot lock current version - file does not exist: ${Q}`, {
                level: "info"
            });
            return
        }
        if (As()) {
            if (!await Hp2(Q, B)) {
                n("tengu_version_lock_failed", {
                    is_pid_based: !0,
                    is_lifetime_lock: !0
                }), CW1(Q, Error("Lock already held by another process"));
                return
            }
            n("tengu_version_lock_acquired", {
                is_pid_based: !0,
                is_lifetime_lock: !0
            }), k(`Acquired PID lock on running version: ${Q}`)
        } else {
            let Z;
            try {
                Z = await $W1.default.lock(Q, {
                    stale: sC0,
                    retries: 0,
                    lockfilePath: B,
                    onCompromised: (Y) => {
                        k(`NON-FATAL: Lock on running version was compromised: ${Y.message}`, {
                            level: "info"
                        })
                    }
                }), n("tengu_version_lock_acquired", {
                    is_pid_based: !1,
                    is_lifetime_lock: !0
                }), k(`Acquired mtime-based lock on running version: ${Q}`), B3(async () => {
                    try {
                        await Z?.()
                    } catch {}
                })
            } catch (Y) {
                n("tengu_version_lock_failed", {
                    is_pid_based: !1,
                    is_lifetime_lock: !0
                }), CW1(Q, Y);
                return
            }
        }
    } catch (Q) {
        k(`NON-FATAL: Failed to lock current version during execution ${Q instanceof Error?Q.message:String(Q)}`, {
            level: "info"
        })
    }
}

