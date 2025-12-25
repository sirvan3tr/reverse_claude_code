var tL0 = O(() => {
    e2();
    c1();
    Q0();
    _31();
    wm();
    qX();
    HQ();
    AB();
    DB();
    qX();
    J9();
    sL0 = W0(async (A) => {
        let Q = KFA(vQ(), "skills"),
            B = KFA(BL(), ".claude", "skills"),
            G = pq0("skills", A);
        k(`Loading skills from: managed=${B}, user=${Q}, project=[${G.join(", ")}]`);
        let [Z, Y, J] = await Promise.all([oL0(B, "policySettings"), UV("userSettings") ? oL0(Q, "userSettings") : Promise.resolve([]), UV("projectSettings") ? Promise.all(G.map((H) => oL0(H, "projectSettings"))) : Promise.resolve([])]), X = await y77(A), I = [...Z, ...Y, ...J.flat(), ...X], W = new Map, K = [];
        for (let {
                skill: H,
                filePath: D
            }
            of I) {
            if (H.type !== "prompt") continue;
            let F = j77(D);
            if (F === null) {
                K.push(H);
                continue
            }
            let E = W.get(F);
            if (E !== void 0) {
                k(`Skipping duplicate skill '${H.name}' from ${H.source} (same inode already loaded from ${E})`);
                continue
            }
            W.set(F, H.source), K.push(H)
        }
        let V = I.length - K.length;
        if (V > 0) k(`Deduplicated ${V} skills (same inode)`);
        return k(`Loaded ${K.length} unique skills (managed: ${Z.length}, user: ${Y.length}, project: ${J.flat().length}, legacy commands: ${X.length})`), K
    })
});

