async function ir3(A, {
    metadata: Q,
    clientMetadata: B,
    fetchFn: G
}) {
    let Z;
    if (Q) {
        if (!Q.registration_endpoint) throw Error("Incompatible auth server: does not support dynamic client registration");
        Z = new URL(Q.registration_endpoint)
    } else Z = new URL("/register", A);
    let Y = await (G !== null && G !== void 0 ? G : fetch)(Z, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(B)
    });
    if (!Y.ok) throw await HA2(Y);
    return JA2.parse(await Y.json())
}
