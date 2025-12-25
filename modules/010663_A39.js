function A39() {
    let A = x4(),
        Q = [];
    if (A !== "firstParty") {
        let Z = {
            bedrock: "AWS Bedrock",
            vertex: "Google Vertex AI",
            foundry: "Microsoft Foundry"
        } [A];
        Q.push({
            label: "API provider",
            value: Z
        })
    }
    if (A === "firstParty") {
        let Z = process.env.ANTHROPIC_BASE_URL;
        if (Z) Q.push({
            label: "Anthropic base URL",
            value: Z
        })
    } else if (A === "bedrock") {
        let Z = process.env.BEDROCK_BASE_URL;
        if (Z) Q.push({
            label: "Bedrock base URL",
            value: Z
        });
        if (Q.push({
                label: "AWS region",
                value: bt()
            }), F0(process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH)) Q.push({
            value: "AWS auth skipped"
        })
    } else if (A === "vertex") {
        let Z = process.env.VERTEX_BASE_URL;
        if (Z) Q.push({
            label: "Vertex base URL",
            value: Z
        });
        let Y = process.env.ANTHROPIC_VERTEX_PROJECT_ID;
        if (Y) Q.push({
            label: "GCP project",
            value: Y
        });
        if (Q.push({
                label: "Default region",
                value: Jj()
            }), F0(process.env.CLAUDE_CODE_SKIP_VERTEX_AUTH)) Q.push({
            value: "GCP auth skipped"
        })
    } else if (A === "foundry") {
        let Z = process.env.ANTHROPIC_FOUNDRY_BASE_URL;
        if (Z) Q.push({
            label: "Microsoft Foundry base URL",
            value: Z
        });
        let Y = process.env.ANTHROPIC_FOUNDRY_RESOURCE;
        if (Y) Q.push({
            label: "Microsoft Foundry resource",
            value: Y
        });
        if (F0(process.env.CLAUDE_CODE_SKIP_FOUNDRY_AUTH)) Q.push({
            value: "Microsoft Foundry auth skipped"
        })
    }
    let B = Qi();
    if (B) Q.push({
        label: "Proxy",
        value: B
    });
    let G = dj();
    if (process.env.NODE_EXTRA_CA_CERTS) Q.push({
        label: "Additional CA cert(s)",
        value: process.env.NODE_EXTRA_CA_CERTS
    });
    if (G) {
        if (G.cert && process.env.CLAUDE_CODE_CLIENT_CERT) Q.push({
            label: "mTLS client cert",
            value: process.env.CLAUDE_CODE_CLIENT_CERT
        });
        if (G.key && process.env.CLAUDE_CODE_CLIENT_KEY) Q.push({
            label: "mTLS client key",
            value: process.env.CLAUDE_CODE_CLIENT_KEY
        })
    }
    return Q
}

