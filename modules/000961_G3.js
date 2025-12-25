var G3 = O(() => {
    e2();
    c1();
    HQ();
    d$1 = ["macos", "wsl"], kQ = W0(() => {
        try {
            if (process.platform === "darwin") return "macos";
            if (process.platform === "win32") return "windows";
            if (process.platform === "linux") {
                try {
                    let A = jA().readFileSync("/proc/version", {
                        encoding: "utf8"
                    });
                    if (A.toLowerCase().includes("microsoft") || A.toLowerCase().includes("wsl")) return "wsl"
                } catch (A) {
                    t(A instanceof Error ? A : Error(String(A)))
                }
                return "linux"
            }
            return "unknown"
        } catch (A) {
            return t(A instanceof Error ? A : Error(String(A))), "unknown"
        }
    }), Qe = W0(() => {
        if (process.platform !== "linux") return;
        try {
            let A = jA().readFileSync("/proc/version", {
                    encoding: "utf8"
                }),
                Q = A.match(/WSL(\d+)/i);
            if (Q && Q[1]) return Q[1];
            if (A.toLowerCase().includes("microsoft")) return "1";
            return
        } catch (A) {
            t(A instanceof Error ? A : Error(String(A)));
            return
        }
    }), Ip0 = kQ() !== "windows"
});
