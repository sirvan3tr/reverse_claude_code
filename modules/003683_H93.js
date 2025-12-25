async function H93(A, Q, B = {
    command: "rg"
}, G = Yn1, Z = !1, Y) {
    let J = [];
    if (Q) {
        J.push("--ro-bind", "/", "/");
        let I = [];
        for (let K of Q.allowOnly || []) {
            let V = WT(K);
            if (FB(`[Sandbox Linux] Processing write path: ${K} -> ${V}`), V.startsWith("/dev/")) {
                FB(`[Sandbox Linux] Skipping /dev path: ${V}`);
                continue
            }
            if (!KT.existsSync(V)) {
                FB(`[Sandbox Linux] Skipping non-existent write path: ${V}`);
                continue
            }
            J.push("--bind", V, V), I.push(V)
        }
        let W = [...Q.denyWithinAllow || [], ...await W93(B, G, Z, Y)];
        for (let K of W) {
            let V = WT(K);
            if (V.startsWith("/dev/")) continue;
            if (!KT.existsSync(V)) {
                FB(`[Sandbox Linux] Skipping non-existent deny path: ${V}`);
                continue
            }
            if (I.some((D) => V.startsWith(D + "/") || V === D)) J.push("--ro-bind", V, V);
            else FB(`[Sandbox Linux] Skipping deny path not within allowed paths: ${V}`)
        }
    } else J.push("--bind", "/", "/");
    let X = [...A?.denyOnly || []];
    if (KT.existsSync("/etc/ssh/ssh_config.d")) X.push("/etc/ssh/ssh_config.d");
    for (let I of X) {
        let W = WT(I);
        if (!KT.existsSync(W)) {
            FB(`[Sandbox Linux] Skipping non-existent read deny path: ${W}`);
            continue
        }
        if (KT.statSync(W).isDirectory()) J.push("--tmpfs", W);
        else J.push("--ro-bind", "/dev/null", W)
    }
    return J
}
