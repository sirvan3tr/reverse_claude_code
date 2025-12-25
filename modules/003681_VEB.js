async function VEB(A, Q) {
    let B = I93(8).toString("hex"),
        G = IEB(XEB(), `claude-http-${B}.sock`),
        Z = IEB(XEB(), `claude-socks-${B}.sock`),
        Y = [`UNIX-LISTEN:${G},fork,reuseaddr`, `TCP:localhost:${A},keepalive,keepidle=10,keepintvl=5,keepcnt=3`];
    FB(`Starting HTTP bridge: socat ${Y.join(" ")}`);
    let J = JEB("socat", Y, {
        stdio: "ignore"
    });
    if (!J.pid) throw Error("Failed to start HTTP bridge process");
    J.on("error", (K) => {
        FB(`HTTP bridge process error: ${K}`, {
            level: "error"
        })
    }), J.on("exit", (K, V) => {
        FB(`HTTP bridge process exited with code ${K}, signal ${V}`, {
            level: K === 0 ? "info" : "error"
        })
    });
    let X = [`UNIX-LISTEN:${Z},fork,reuseaddr`, `TCP:localhost:${Q},keepalive,keepidle=10,keepintvl=5,keepcnt=3`];
    FB(`Starting SOCKS bridge: socat ${X.join(" ")}`);
    let I = JEB("socat", X, {
        stdio: "ignore"
    });
    if (!I.pid) {
        if (J.pid) try {
            process.kill(J.pid, "SIGTERM")
        } catch {}
        throw Error("Failed to start SOCKS bridge process")
    }
    I.on("error", (K) => {
        FB(`SOCKS bridge process error: ${K}`, {
            level: "error"
        })
    }), I.on("exit", (K, V) => {
        FB(`SOCKS bridge process exited with code ${K}, signal ${V}`, {
            level: K === 0 ? "info" : "error"
        })
    });
    let W = 5;
    for (let K = 0; K < W; K++) {
        if (!J.pid || J.killed || !I.pid || I.killed) throw Error("Linux bridge process died unexpectedly");
        try {
            if (KT.existsSync(G) && KT.existsSync(Z)) {
                FB(`Linux bridges ready after ${K+1} attempts`);
                break
            }
        } catch (V) {
            FB(`Error checking sockets (attempt ${K+1}): ${V}`, {
                level: "error"
            })
        }
        if (K === W - 1) {
            if (J.pid) try {
                process.kill(J.pid, "SIGTERM")
            } catch {}
            if (I.pid) try {
                process.kill(I.pid, "SIGTERM")
            } catch {}
            throw Error(`Failed to create bridge sockets after ${W} attempts`)
        }
        await new Promise((V) => setTimeout(V, K * 100))
    }
    return {
        httpSocketPath: G,
        socksSocketPath: Z,
        httpBridgeProcess: J,
        socksBridgeProcess: I,
        httpProxyPort: A,
        socksProxyPort: Q
    }
}

