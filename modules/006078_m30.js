async function m30(A, {
    serverUrl: Q,
    authorizationCode: B,
    scope: G,
    resourceMetadataUrl: Z,
    fetchFn: Y
}) {
    var J, X;
    let I, W;
    try {
        if (I = await hr3(Q, {
                resourceMetadataUrl: Z
            }, Y), I.authorization_servers && I.authorization_servers.length > 0) W = I.authorization_servers[0]
    } catch (L) {}
    if (!W) W = new URL("/", Q);
    let K = await fr3(Q, A, I),
        V = await $TA(W, {
            fetchFn: Y
        }),
        H = await Promise.resolve(A.clientInformation());
    if (!H) {
        if (B !== void 0) throw Error("Existing OAuth client information is required when exchanging an authorization code");
        let L = (V === null || V === void 0 ? void 0 : V.client_id_metadata_document_supported) === !0,
            N = A.clientMetadataUrl;
        if (N && !br3(N)) throw new YWA(`clientMetadataUrl must be a valid HTTPS URL with a non-root pathname, got: ${N}`);
        if (L && N) H = {
            client_id: N
        }, await ((J = A.saveClientInformation) === null || J === void 0 ? void 0 : J.call(A, H));
        else {
            if (!A.saveClientInformation) throw Error("OAuth client information must be saveable for dynamic registration");
            let R = await ir3(W, {
                metadata: V,
                clientMetadata: A.clientMetadata,
                fetchFn: Y
            });
            await A.saveClientInformation(R), H = R
        }
    }
    let D = !A.redirectUrl;
    if (B !== void 0 || D) {
        let L = await lr3(A, W, {
            metadata: V,
            resource: K,
            authorizationCode: B,
            fetchFn: Y
        });
        return await A.saveTokens(L), "AUTHORIZED"
    }
    let F = await A.tokens();
    if (F === null || F === void 0 ? void 0 : F.refresh_token) try {
        let L = await c30(W, {
            metadata: V,
            clientInformation: H,
            refreshToken: F.refresh_token,
            resource: K,
            addClientAuthentication: A.addClientAuthentication,
            fetchFn: Y
        });
        return await A.saveTokens(L), "AUTHORIZED"
    } catch (L) {
        if (!(L instanceof xK) || L instanceof Pa);
        else throw L
    }
    let E = A.state ? await A.state() : void 0,
        {
            authorizationUrl: z,
            codeVerifier: $
        } = await pr3(W, {
            metadata: V,
            clientInformation: H,
            state: E,
            redirectUrl: A.redirectUrl,
            scope: G || ((X = I === null || I === void 0 ? void 0 : I.scopes_supported) === null || X === void 0 ? void 0 : X.join(" ")) || A.clientMetadata.scope,
            resource: K
        });
    return await A.saveCodeVerifier($), await A.redirectToAuthorization(z), "REDIRECT"
}

