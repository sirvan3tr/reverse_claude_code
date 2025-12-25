function JIQ(A) {
    if (!p_8(A)) throw Error("Invalid API key format. API key must contain only alphanumeric characters, dashes, and underscores.");
    PsQ();
    let Q = !1;
    if (process.platform === "darwin") try {
        let G = tc(),
            Z = oCA(),
            Y = Buffer.from(A, "utf-8").toString("hex"),
            J = `add-generic-password -U -a "${Z}" -s "${G}" -X "${Y}"
`;
        xZ("security -i", {
            input: J,
            stdio: ["pipe", "pipe", "pipe"]
        }), n("tengu_api_key_saved_to_keychain", {}), Q = !0
    } catch (G) {
        t(G), n("tengu_api_key_keychain_error", {
            error: G.message
        }), n("tengu_api_key_saved_to_config", {})
    } else n("tengu_api_key_saved_to_config", {});
    let B = LN(A);
    d0((G) => {
        let Z = G.customApiKeyResponses?.approved ?? [];
        return {
            ...G,
            primaryApiKey: Q ? G.primaryApiKey : A,
            customApiKeyResponses: {
                ...G.customApiKeyResponses,
                approved: Z.includes(B) ? Z : [...Z, B],
                rejected: G.customApiKeyResponses?.rejected ?? []
            }
        }
    }), kqA.cache.clear?.()
}

