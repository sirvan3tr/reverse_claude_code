var ZqB, YqB, JqB, XqB, zG3 = () => Promise.resolve().then(() => l(Tm1(), 1)).then(({
        fromNodeProviderChain: A
    }) => A({
        clientConfig: {
            requestHandler: new YqB.FetchHttpHandler({
                requestInit: (Q) => {
                    return {
                        ...Q
                    }
                }
            })
        }
    })).catch((A) => {
        throw Error(`Failed to import '@aws-sdk/credential-providers'.You can provide a custom \`providerChainResolver\` in the client options if your runtime does not have access to '@aws-sdk/credential-providers': \`new AnthropicBedrock({ providerChainResolver })\` Original error: ${A.message}`)
    }),
    IqB = async (A, Q) => {
        EG3(A.method, "Expected request method property to be set");
        let B = await (Q.providerChainResolver ? Q.providerChainResolver() : zG3()),
            G = await CG3(() => {
                if (Q.awsAccessKey) process.env.AWS_ACCESS_KEY_ID = Q.awsAccessKey;
                if (Q.awsSecretKey) process.env.AWS_SECRET_ACCESS_KEY = Q.awsSecretKey;
                if (Q.awsSessionToken) process.env.AWS_SESSION_TOKEN = Q.awsSessionToken
            }, () => B()),
            Z = new XqB.SignatureV4({
                service: "bedrock",
                region: Q.regionName,
                credentials: G,
                sha256: ZqB.Sha256
            }),
            Y = new URL(Q.url),
            J = !A.headers ? {} : (Symbol.iterator in A.headers) ? Object.fromEntries(Array.from(A.headers).map((W) => [...W])) : {
                ...A.headers
            };
        delete J.connection, J.host = Y.hostname;
        let X = new JqB.HttpRequest({
            method: A.method.toUpperCase(),
            protocol: Y.protocol,
            path: Y.pathname,
            headers: J,
            body: A.body
        });
        return (await Z.sign(X)).headers
    }, CG3 = async (A, Q) => {
        let B = {
            ...process.env
        };
        try {
            return A(), await Q()
        } finally {
            process.env = B
        }
    };
