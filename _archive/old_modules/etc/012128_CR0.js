async function CR0(A, Q) {
    let B = sD1;
    if (B === null) B = await sW7();
    if (!B || !aW7.has(A)) return;
    try {
        let G = await Wi({
                model: Q.model
            }),
            {
                envContext: Z,
                ...Y
            } = G,
            J = {
                ...Y,
                ...Z,
                ...Q
            };
        if (typeof J.toolName === "string" && J.toolName.startsWith("mcp__")) J.toolName = "mcp";
        if (typeof J.model === "string" && !J.model.startsWith("claude-")) J.model = "other";
        if (typeof J.version === "string") J.version = J.version.replace(/^(\d+\.\d+\.\d+-dev\.\d{8})\.t\d+\.sha[a-f0-9]+$/, "$1");
        if (J.status !== void 0 && J.status !== null) {
            let K = String(J.status);
            J.http_status = K;
            let V = K.charAt(0);
            if (V >= "1" && V <= "5") J.http_status_range = `${V}xx`;
            delete J.status
        }
        let X = J,
            W = {
                ddsource: "nodejs",
                ddtags: oW7.filter((K) => X[K] !== void 0 && X[K] !== null).map((K) => `${JD9(K)}:${X[K]}`).join(","),
                message: A,
                service: "claude-code",
                hostname: "claude-code",
                env: "external"
            };
        for (let [K, V] of Object.entries(J))
            if (V !== void 0 && V !== null) W[JD9(K)] = V;
        if (kfA.push(W), kfA.length >= iW7) {
            if (Yp) clearTimeout(Yp), Yp = null;
            zR0()
        } else rW7()
    } catch (G) {
        t(G instanceof Error ? G : Error(String(G)))
    }
}
