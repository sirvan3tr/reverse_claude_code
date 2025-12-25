async function BIQ(A, Q, B, G, Z = !1, Y) {
    let J = {
        grant_type: "authorization_code",
        code: A,
        redirect_uri: Z ? D9().MANUAL_REDIRECT_URL : `http://localhost:${G}/callback`,
        client_id: D9().CLIENT_ID,
        code_verifier: B,
        state: Q
    };
    if (Y !== void 0) J.expires_in = Y;
    let X = await SQ.post(D9().TOKEN_URL, J, {
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (X.status !== 200) throw Error(X.status === 401 ? "Authentication failed: Invalid authorization code" : `Token exchange failed (${X.status}): ${X.statusText}`);
    return n("tengu_oauth_token_exchange_success", {}), X.data
}
