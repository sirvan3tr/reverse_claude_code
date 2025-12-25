async function JQ2(A, Q, B, G) {
    let Z = jA();
    if (jR(G, `Downloading marketplace from ${A}`), k(`Downloading marketplace from URL: ${A}`), B && Object.keys(B).length > 0) k(`Using custom headers: ${JSON.stringify(TA5(B))}`);
    let Y = {
            ...B,
            "User-Agent": "Claude-Code-Plugin-Manager"
        },
        J;
    try {
        J = await SQ.get(A, {
            timeout: 1e4,
            headers: Y
        })
    } catch (W) {
        if (SQ.isAxiosError(W)) {
            if (W.code === "ECONNREFUSED" || W.code === "ENOTFOUND") throw Error(`Could not connect to ${A}. Please check your internet connection and verify the URL is correct.

Technical details: ${W.message}`);
            if (W.code === "ETIMEDOUT") throw Error(`Request timed out while downloading marketplace from ${A}. The server may be slow or unreachable.

Technical details: ${W.message}`);
            if (W.response) throw Error(`HTTP ${W.response.status} error while downloading marketplace from ${A}. The marketplace file may not exist at this URL.

Technical details: ${W.message}`)
        }
        throw Error(`Failed to download marketplace from ${A}: ${W instanceof Error?W.message:String(W)}`)
    }
    jR(G, "Validating marketplace data");
    let X = qWA.safeParse(J.data);
    if (!X.success) throw new HU(`Invalid marketplace schema from URL: ${X.error.errors.map((W)=>`${W.path.join(".")}: ${W.message}`).join(", ")}`, A, J.data);
    jR(G, "Saving marketplace to cache");
    let I = K$(Q, "..");
    Z.mkdirSync(I), Z.writeFileSync(Q, JSON.stringify(X.data, null, 2), {
        encoding: "utf-8",
        flush: !0
    })
}

