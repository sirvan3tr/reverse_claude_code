async function oC({
    apiKey: A,
    maxRetries: Q,
    model: B,
    fetchOverride: G
}) {
    let Z = process.env.CLAUDE_CODE_CONTAINER_ID,
        Y = process.env.CLAUDE_CODE_REMOTE_SESSION_ID,
        J = {
            "x-app": "cli",
            "User-Agent": Yi(),
            ...hT3(),
            ...Z ? {
                "x-claude-remote-container-id": Z
            } : {},
            ...Y ? {
                "x-claude-remote-session-id": Y
            } : {}
        };
    if (F0(process.env.CLAUDE_CODE_ADDITIONAL_PROTECTION)) J["x-anthropic-additional-protection"] = "true";
    if (await Vg(), !zB()) fT3(J, q9());
    let I = {
        defaultHeaders: J,
        maxRetries: Q,
        timeout: parseInt(process.env.API_TIMEOUT_MS || String(600000), 10),
        dangerouslyAllowBrowser: !0,
        fetchOptions: FZA(),
        ...G && {
            fetch: G
        }
    };
    if (F0(process.env.CLAUDE_CODE_USE_BEDROCK)) {
        let K = B === UK() && process.env.ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION ? process.env.ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION : bt(),
            V = {
                ...I,
                awsRegion: K,
                ...F0(process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH) && {
                    skipAuth: !0
                },
                ...Lx() && {
                    logger: Q91()
                }
            };
        if (process.env.AWS_BEARER_TOKEN_BEDROCK) V.skipAuth = !0, V.defaultHeaders = {
            ...V.defaultHeaders,
            Authorization: `Bearer ${process.env.AWS_BEARER_TOKEN_BEDROCK}`
        };
        else if (!F0(process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH)) {
            let H = await X1A();
            if (H) V.awsAccessKey = H.accessKeyId, V.awsSecretKey = H.secretAccessKey, V.awsSessionToken = H.sessionToken
        }
        return new k01(V)
    }
    if (F0(process.env.CLAUDE_CODE_USE_FOUNDRY)) {
        let K;
        if (!process.env.ANTHROPIC_FOUNDRY_API_KEY)
            if (F0(process.env.CLAUDE_CODE_SKIP_FOUNDRY_AUTH)) K = () => Promise.resolve("");
            else K = g00(new A91, "https://cognitiveservices.azure.com/.default");
        let V = {
            ...I,
            ...K && {
                azureADTokenProvider: K
            },
            ...Lx() && {
                logger: Q91()
            }
        };
        return new g01(V)
    }
    if (F0(process.env.CLAUDE_CODE_USE_VERTEX)) {
        let K = process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || process.env.gcloud_project || process.env.google_cloud_project,
            V = process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.google_application_credentials,
            H = F0(process.env.CLAUDE_CODE_SKIP_VERTEX_AUTH) ? {
                getClient: () => ({
                    getRequestHeaders: () => ({})
                })
            } : new PmB.GoogleAuth({
                scopes: ["https://www.googleapis.com/auth/cloud-platform"],
                ...K || V ? {} : {
                    projectId: process.env.ANTHROPIC_VERTEX_PROJECT_ID
                }
            }),
            D = {
                ...I,
                region: ofA(B),
                googleAuth: H,
                ...Lx() && {
                    logger: Q91()
                }
            };
        return new yQ1(D)
    }
    let W = {
        apiKey: zB() ? null : A || eq(),
        authToken: zB() ? d6()?.accessToken : void 0,
        ...{},
        ...I,
        ...Lx() && {
            logger: Q91()
        }
    };
    return new OT(W)
}

