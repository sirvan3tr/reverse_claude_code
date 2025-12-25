async function $TA(A, {
    fetchFn: Q = fetch,
    protocolVersion: B = Da
} = {}) {
    var G;
    let Z = {
            "MCP-Protocol-Version": B,
            Accept: "application/json"
        },
        Y = dr3(A);
    for (let {
            url: J,
            type: X
        }
        of Y) {
        let I = await p30(J, Z, Q);
        if (!I) continue;
        if (!I.ok) {
            if (await ((G = I.body) === null || G === void 0 ? void 0 : G.cancel()), I.status >= 400 && I.status < 500) continue;
            throw Error(`HTTP ${I.status} trying to load ${X==="oauth"?"OAuth":"OpenID provider"} metadata from ${J}`)
        }
        if (X === "oauth") return h30.parse(await I.json());
        else return ZA2.parse(await I.json())
    }
    return
}
