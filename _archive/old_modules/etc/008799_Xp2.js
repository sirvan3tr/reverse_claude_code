async function Xp2(A, Q, B, G) {
    let Z = jA(),
        Y = B === Jp2,
        J = B === FW1;
    if (Z.existsSync(Q)) Z.rmSync(Q, {
        recursive: !0,
        force: !0
    });
    let X = Ob(),
        I = Date.now();
    n("tengu_binary_download_attempt", {
        is_cdn: Y,
        is_gcs: J
    });
    let W;
    try {
        W = (await SQ.get(`${B}/${A}/manifest.json`, {
            timeout: 1e4,
            responseType: "json",
            ...G
        })).data
    } catch (E) {
        let z = Date.now() - I,
            $ = E instanceof Error ? E.message : String(E),
            L;
        if (SQ.isAxiosError(E) && E.response) L = E.response.status;
        throw n("tengu_binary_manifest_fetch_failure", {
            latency_ms: z,
            http_status: L,
            is_cdn: Y,
            is_gcs: J,
            is_timeout: $.includes("timeout")
        }), t(Error(`Failed to fetch manifest from ${B}/${A}/manifest.json: ${$}`)), E
    }
    let K = W.platforms[X];
    if (!K) throw n("tengu_binary_platform_not_found", {
        is_cdn: Y,
        is_gcs: J
    }), Error(`Platform ${X} not found in manifest for version ${A}`);
    let V = K.checksum,
        H = fvA(X),
        D = `${B}/${A}/${X}/${H}`;
    Z.mkdirSync(Q);
    let F = iC0(Q, H);
    try {
        await ia5(D, V, F, G || {});
        let E = Date.now() - I;
        n("tengu_binary_download_success", {
            latency_ms: E,
            is_cdn: Y,
            is_gcs: J
        })
    } catch (E) {
        let z = Date.now() - I,
            $ = E instanceof Error ? E.message : String(E),
            L;
        if (SQ.isAxiosError(E) && E.response) L = E.response.status;
        throw n("tengu_binary_download_failure", {
            latency_ms: z,
            http_status: L,
            is_cdn: Y,
            is_gcs: J,
            is_timeout: $.includes("timeout"),
            is_checksum_mismatch: $.includes("Checksum mismatch")
        }), t(Error(`Failed to download binary from ${D}: ${$}`)), E
    }
}
