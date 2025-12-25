async function pr3(A, {
    metadata: Q,
    clientInformation: B,
    redirectUrl: G,
    scope: Z,
    state: Y,
    resource: J
}) {
    let X;
    if (Q) {
        if (X = new URL(Q.authorization_endpoint), !Q.response_types_supported.includes(g30)) throw Error(`Incompatible auth server: does not support response type ${g30}`);
        if (Q.code_challenge_methods_supported && !Q.code_challenge_methods_supported.includes(u30)) throw Error(`Incompatible auth server: does not support code challenge method ${u30}`)
    } else X = new URL("/authorize", A);
    let I = await f30(),
        W = I.code_verifier,
        K = I.code_challenge;
    if (X.searchParams.set("response_type", g30), X.searchParams.set("client_id", B.client_id), X.searchParams.set("code_challenge", K), X.searchParams.set("code_challenge_method", u30), X.searchParams.set("redirect_uri", String(G)), Y) X.searchParams.set("state", Y);
    if (Z) X.searchParams.set("scope", Z);
    if (Z === null || Z === void 0 ? void 0 : Z.includes("offline_access")) X.searchParams.append("prompt", "consent");
    if (J) X.searchParams.set("resource", J.href);
    return {
        authorizationUrl: X,
        codeVerifier: W
    }
}

