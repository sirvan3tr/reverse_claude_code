async function Fj2(A) {
    let Q = d6()?.accessToken;
    if (!Q) throw Error("No access token for polling");
    let B = await By();
    if (!B) throw Error("No org UUID for polling");
    let G = _V(Q),
        Z = `${D9().BASE_API_URL}/v1/sessions/${A}/events`,
        Y = await SQ.get(Z, {
            headers: {
                ...G,
                "x-organization-uuid": B
            },
            timeout: 30000
        });
    if (Y.status !== 200) throw Error(`Failed to fetch session events: ${Y.statusText}`);
    let J = Y.data;
    if (!J?.data || !Array.isArray(J.data)) throw Error("Invalid events response");
    let X = [];
    for (let W of J.data)
        if (W && typeof W === "object" && "type" in W) {
            if (W.type === "env_manager_log" || W.type === "control_response") continue;
            if ("session_id" in W) X.push(W)
        } let I;
    try {
        let W = await RTA(A);
        I = W50(W)
    } catch {}
    return {
        log: X,
        branch: I
    }
}
