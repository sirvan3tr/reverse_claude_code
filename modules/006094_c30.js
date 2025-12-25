async function c30(A, {
    metadata: Q,
    clientInformation: B,
    refreshToken: G,
    resource: Z,
    addClientAuthentication: Y,
    fetchFn: J
}) {
    let X = new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: G
        }),
        I = await DA2(A, {
            metadata: Q,
            tokenRequestParams: X,
            clientInformation: B,
            addClientAuthentication: Y,
            resource: Z,
            fetchFn: J
        });
    return {
        refresh_token: G,
        ...I
    }
}
