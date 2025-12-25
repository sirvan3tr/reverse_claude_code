async function hlQ() {
    let A = bt(),
        Q = F0(process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH),
        B = {
            region: A,
            ...process.env.ANTHROPIC_BEDROCK_BASE_URL && {
                endpoint: process.env.ANTHROPIC_BEDROCK_BASE_URL
            },
            ...Ug1(),
            ...Q && {
                requestHandler: new qg1.NodeHttpHandler,
                httpAuthSchemes: [{
                    schemeId: "smithy.api#noAuth",
                    identityProvider: () => async () => ({}),
                    signer: new wg1.NoAuthSigner
                }],
                httpAuthSchemeProvider: () => [{
                    schemeId: "smithy.api#noAuth"
                }]
            }
        };
    if (!Q && !process.env.AWS_BEARER_TOKEN_BEDROCK) {
        let G = await X1A();
        if (G) B.credentials = {
            accessKeyId: G.accessKeyId,
            secretAccessKey: G.secretAccessKey,
            sessionToken: G.sessionToken
        }
    }
    return new klQ.BedrockRuntimeClient(B)
}

