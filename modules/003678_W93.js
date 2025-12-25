async function W93(A = {
    command: "rg"
}, Q = Yn1, B = !1, G) {
    let Z = process.cwd(),
        Y = new AbortController,
        J = G ?? Y.signal,
        X = xA1(),
        I = [...qLA.map((V) => wv.resolve(Z, V)), ...X.map((V) => wv.resolve(Z, V)), wv.resolve(Z, ".git/hooks")];
    if (!B) I.push(wv.resolve(Z, ".git/config"));
    let W = [];
    for (let V of qLA) W.push("--iglob", V);
    for (let V of X) W.push("--iglob", `**/${V}/**`);
    if (W.push("--iglob", "**/.git/hooks/**"), !B) W.push("--iglob", "**/.git/config");
    let K = [];
    try {
        K = await eFB(["--files", "--hidden", "--max-depth", String(Q), ...W, "-g", "!**/node_modules/**"], Z, J, A)
    } catch (V) {
        FB(`[Sandbox] ripgrep scan failed: ${V}`)
    }
    for (let V of K) {
        let H = wv.resolve(Z, V),
            D = !1;
        for (let F of [...X, ".git"]) {
            let E = ei1(F),
                z = H.split(wv.sep),
                $ = z.findIndex((L) => ei1(L) === E);
            if ($ !== -1) {
                if (F === ".git") {
                    let L = z.slice(0, $ + 1).join(wv.sep);
                    if (V.includes(".git/hooks")) I.push(wv.join(L, "hooks"));
                    else if (V.includes(".git/config")) I.push(wv.join(L, "config"))
                } else I.push(z.slice(0, $ + 1).join(wv.sep));
                D = !0;
                break
            }
        }
        if (!D) I.push(H)
    }
    return [...new Set(I)]
}

