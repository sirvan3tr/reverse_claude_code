var yx = O(() => {
    e2();
    c1();
    u6();
    Q0();
    AB();
    N0();
    G3();
    Vp0 = l(agA(), 1), Ec9 = Hc9(require("url").pathToFileURL(__filename).href), zc9 = Rc.join(Ec9, "../"), VuA = W0(() => {
        if (AI(process.env.USE_BUILTIN_RIPGREP)) {
            let {
                cmd: G
            } = Vp0.findActualExecutable("rg", []);
            if (G !== "rg") return {
                mode: "system",
                command: "rg",
                args: []
            }
        }
        if (DG()) return {
            mode: "builtin",
            command: process.execPath,
            args: ["--ripgrep"]
        };
        let Q = Rc.resolve(zc9, "vendor", "ripgrep");
        return {
            mode: "builtin",
            command: process.platform === "win32" ? Rc.resolve(Q, "x64-win32", "rg.exe") : Rc.resolve(Q, `${process.arch}-${process.platform}`, "rg"),
            args: []
        }
    });
    HuA = W0(async (A, Q, B = []) => {
        if (Rc.resolve(A) === Rc.resolve(Dc9())) return;
        try {
            let G = ["--files", "--hidden"];
            B.forEach((I) => {
                G.push("--glob", `!${I}`)
            });
            let Y = (await xx(G, A, Q)).length;
            if (Y === 0) return 0;
            let J = Math.floor(Math.log10(Y)),
                X = Math.pow(10, J);
            return Math.round(Y / X) * X
        } catch (G) {
            t(G instanceof Error ? G : Error(String(G)))
        }
    });
    Uc9 = W0(async () => {
        if (KuA !== null) return;
        let A = VuA();
        try {
            let Q = await WQ(A.command, [...A.args, "--version"], {
                    timeout: 5000
                }),
                B = Q.code === 0 && !!Q.stdout && Q.stdout.startsWith("ripgrep ");
            KuA = {
                working: B,
                lastTested: Date.now(),
                config: A
            }, k(`Ripgrep first use test: ${B?"PASSED":"FAILED"} (mode=${A.mode}, path=${A.command})`), n("tengu_ripgrep_availability", {
                working: B ? 1 : 0,
                using_system: A.mode === "system" ? 1 : 0
            })
        } catch (Q) {
            KuA = {
                working: !1,
                lastTested: Date.now(),
                config: A
            }, t(Q instanceof Error ? Q : Error(String(Q)))
        }
    })
});
