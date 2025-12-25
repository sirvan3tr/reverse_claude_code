async function re2(A) {
    let Q = p07();
    if (!Q) throw Error("Claude in Chrome Native Host not supported on this platform");
    let B = x$(Q, d07),
        G = {
            name: JV1,
            description: "Claude Code Browser Extension Native Host",
            path: A,
            type: "stdio",
            allowed_origins: ["chrome-extension://fcoeoabgfenejglbffodgkkbkcdhcgfn/", ...[]]
        },
        Z = JSON.stringify(G, null, 2);
    if (await ee2(B, "utf-8").catch(() => null) === Z) return;
    if (await te2(Q, {
            recursive: !0
        }), await AA9(B, Z), kQ() === "windows") c07(B);
    k(`[Claude in Chrome] Installed Chrome native host manifest at: ${B}`), v4A().then((J) => {
        if (J) k("[Claude in Chrome] First-time install detected, opening reconnect page in Chrome"), z82(m07);
        else k("[Claude in Chrome] First-time install detected, but extension not installed, skipping reconnect")
    })
}

