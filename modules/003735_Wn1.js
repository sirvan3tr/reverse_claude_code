async function Wn1() {
    if (fA1) fA1(), fA1 = void 0;
    if (mM?.linuxBridge) {
        let {
            httpSocketPath: Q,
            socksSocketPath: B,
            httpBridgeProcess: G,
            socksBridgeProcess: Z
        } = mM.linuxBridge, Y = [];
        if (G.pid && !G.killed) try {
            process.kill(G.pid, "SIGTERM"), FB("Sent SIGTERM to HTTP bridge process"), Y.push(new Promise((J) => {
                G.once("exit", () => {
                    FB("HTTP bridge process exited"), J()
                }), setTimeout(() => {
                    if (!G.killed) {
                        FB("HTTP bridge did not exit, forcing SIGKILL", {
                            level: "warn"
                        });
                        try {
                            if (G.pid) process.kill(G.pid, "SIGKILL")
                        } catch {}
                    }
                    J()
                }, 5000)
            }))
        } catch (J) {
            if (J.code !== "ESRCH") FB(`Error killing HTTP bridge: ${J}`, {
                level: "error"
            })
        }
        if (Z.pid && !Z.killed) try {
            process.kill(Z.pid, "SIGTERM"), FB("Sent SIGTERM to SOCKS bridge process"), Y.push(new Promise((J) => {
                Z.once("exit", () => {
                    FB("SOCKS bridge process exited"), J()
                }), setTimeout(() => {
                    if (!Z.killed) {
                        FB("SOCKS bridge did not exit, forcing SIGKILL", {
                            level: "warn"
                        });
                        try {
                            if (Z.pid) process.kill(Z.pid, "SIGKILL")
                        } catch {}
                    }
                    J()
                }, 5000)
            }))
        } catch (J) {
            if (J.code !== "ESRCH") FB(`Error killing SOCKS bridge: ${J}`, {
                level: "error"
            })
        }
        if (await Promise.all(Y), Q) try {
            In1.rmSync(Q, {
                force: !0
            }), FB("Cleaned up HTTP socket")
        } catch (J) {
            FB(`HTTP socket cleanup error: ${J}`, {
                level: "error"
            })
        }
        if (B) try {
            In1.rmSync(B, {
                force: !0
            }), FB("Cleaned up SOCKS socket")
        } catch (J) {
            FB(`SOCKS socket cleanup error: ${J}`, {
                level: "error"
            })
        }
    }
    let A = [];
    if (oYA) {
        let Q = oYA,
            B = new Promise((G) => {
                Q.close((Z) => {
                    if (Z && Z.message !== "Server is not running.") FB(`Error closing HTTP proxy server: ${Z.message}`, {
                        level: "error"
                    });
                    G()
                })
            });
        A.push(B)
    }
    if (z0A) {
        let Q = z0A.close().catch((B) => {
            FB(`Error closing SOCKS proxy server: ${B.message}`, {
                level: "error"
            })
        });
        A.push(Q)
    }
    await Promise.all(A), oYA = void 0, z0A = void 0, mM = void 0, ni = void 0
}

