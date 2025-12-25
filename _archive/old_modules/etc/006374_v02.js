async function v02({
    serverName: A,
    endpoint: Q,
    token: B,
    tokenTypeHint: G,
    clientId: Z,
    accessToken: Y
}) {
    let J = new URLSearchParams;
    if (J.set("token", B), J.set("token_type_hint", G), Z) J.set("client_id", Z);
    else QQ(A, `No client_id available for ${G} revocation - server may reject`);
    let X = {
        "Content-Type": "application/x-www-form-urlencoded"
    };
    try {
        await SQ.post(Q, J, {
            headers: X
        }), QQ(A, `Successfully revoked ${G}`)
    } catch (I) {
        if (SQ.isAxiosError(I) && I.response?.status === 401 && Y) QQ(A, `Got 401, retrying ${G} revocation with Bearer auth`), await SQ.post(Q, J, {
            headers: {
                ...X,
                Authorization: `Bearer ${Y}`
            }
        }), QQ(A, `Successfully revoked ${G} with Bearer auth`);
        else throw I
    }
}
