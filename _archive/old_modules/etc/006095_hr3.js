async function hr3(A, Q, B = fetch) {
    var G, Z;
    let Y = await mr3(A, "oauth-protected-resource", B, {
        protocolVersion: Q === null || Q === void 0 ? void 0 : Q.protocolVersion,
        metadataUrl: Q === null || Q === void 0 ? void 0 : Q.resourceMetadataUrl
    });
    if (!Y || Y.status === 404) throw await ((G = Y === null || Y === void 0 ? void 0 : Y.body) === null || G === void 0 ? void 0 : G.cancel()), Error("Resource server does not implement OAuth 2.0 Protected Resource Metadata.");
    if (!Y.ok) throw await ((Z = Y.body) === null || Z === void 0 ? void 0 : Z.cancel()), Error(`HTTP ${Y.status} trying to load well-known OAuth protected resource metadata.`);
    return GA2.parse(await Y.json())
}
