async function DA2(A, {
    metadata: Q,
    tokenRequestParams: B,
    clientInformation: G,
    addClientAuthentication: Z,
    resource: Y,
    fetchFn: J
}) {
    var X;
    let I = (Q === null || Q === void 0 ? void 0 : Q.token_endpoint) ? new URL(Q.token_endpoint) : new URL("/token", A),
        W = new Headers({
            "Content-Type": "application/x-www-form-urlencoded",
            Accept: "application/json"
        });
    if (Y) B.set("resource", Y.href);
    if (Z) await Z(W, B, I, Q);
    else if (G) {
        let V = (X = Q === null || Q === void 0 ? void 0 : Q.token_endpoint_auth_methods_supported) !== null && X !== void 0 ? X : [],
            H = Sr3(G, V);
        xr3(H, G, W, B)
    }
    let K = await (J !== null && J !== void 0 ? J : fetch)(I, {
        method: "POST",
        headers: W,
        body: B
    });
    if (!K.ok) throw await HA2(K);
    return YA2.parse(await K.json())
}
