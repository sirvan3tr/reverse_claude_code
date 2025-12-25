var QAA = O(() => {
    u6();
    lcA();
    e2();
    HQ();
    Q0();
    n5();
    Bb4 = W0(async () => {
        let {
            code: A
        } = await WQ("test", ["-f", "/.dockerenv"]);
        if (A !== 0) return !1;
        return process.platform === "linux"
    }), Zb4 = W0(() => {
        if (process.platform !== "linux") return !1;
        let A = jA();
        try {
            if (A.existsSync("/lib/libc.musl-x86_64.so.1") || A.existsSync("/lib/libc.musl-aarch64.so.1")) return !0;
            let Q = xZ("ldd /bin/ls 2>/dev/null");
            return Q !== null && Q.includes("musl")
        } catch {
            return k("musl detection failed, assuming glibc"), !1
        }
    }), Yb4 = W0(() => {
        if (process.platform === "darwin") return null;
        try {
            let Q = process.pid.toString();
            for (let B = 0; B < 10; B++) {
                let G = ccA(Q);
                if (G) {
                    let Y = G.toLowerCase();
                    for (let J of Gq1)
                        if (Y.includes(J)) return J
                }
                let Z = pcA(Q);
                if (!Z || Z === "0" || Z === Q) break;
                Q = Z
            }
        } catch {}
        return null
    });
    wU = {
        ...DQ,
        terminal: Jb4(),
        getIsDocker: Bb4,
        getIsBubblewrapSandbox: Gb4,
        isMuslEnvironment: Zb4
    }
});

