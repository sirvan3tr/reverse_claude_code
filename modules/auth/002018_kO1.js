function kO1({
    codeChallenge: A,
    state: Q,
    port: B,
    isManual: G,
    loginWithClaudeAi: Z,
    inferenceOnly: Y,
    orgUUID: J
}) {
    let X = Z ? D9().CLAUDE_AI_AUTHORIZE_URL : D9().CONSOLE_AUTHORIZE_URL,
        I = new URL(X);
    I.searchParams.append("code", "true"), I.searchParams.append("client_id", D9().CLIENT_ID), I.searchParams.append("response_type", "code"), I.searchParams.append("redirect_uri", G ? D9().MANUAL_REDIRECT_URL : `http://localhost:${B}/callback`);
    let W = Y ? [t3A] : CBQ;
    if (I.searchParams.append("scope", W.join(" ")), I.searchParams.append("code_challenge", A), I.searchParams.append("code_challenge_method", "S256"), I.searchParams.append("state", Q), J) I.searchParams.append("orgUUID", J);
    return I.toString()
}
