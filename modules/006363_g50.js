async function g50(A, Q) {
    let G = tq().read();
    if (!G?.mcpOAuth) return;
    let Z = pBA(A, Q),
        Y = G.mcpOAuth[Z];
    if (!Y?.accessToken && !Y?.refreshToken) {
        QQ(A, "No tokens to revoke");
        return
    }
    try {
        let J = await $TA(Q.url);
        if (!J) {
            QQ(A, "No OAuth metadata found");
            return
        }
        let X = "revocation_endpoint" in J ? J.revocation_endpoint : null;
        if (!X) {
            QQ(A, "Server does not support token revocation");
            return
        }
        let I = String(X);
        if (QQ(A, `Revoking tokens via ${I}`), Y.refreshToken) try {
            await v02({
                serverName: A,
                endpoint: I,
                token: Y.refreshToken,
                tokenTypeHint: "refresh_token",
                clientId: Y.clientId,
                accessToken: Y.accessToken
            })
        } catch (W) {
            QQ(A, `Failed to revoke refresh token: ${W instanceof Error?W.message:String(W)}`)
        }
        if (Y.accessToken) try {
            await v02({
                serverName: A,
                endpoint: X,
                token: Y.accessToken,
                tokenTypeHint: "access_token",
                clientId: Y.clientId,
                accessToken: Y.accessToken
            })
        } catch (W) {
            QQ(A, `Failed to revoke access token: ${W instanceof Error?W.message:String(W)}`)
        }
    } catch (J) {
        QQ(A, `Failed to revoke tokens: ${J instanceof Error?J.message:String(J)}`)
    }
    b02(A, Q)
}

