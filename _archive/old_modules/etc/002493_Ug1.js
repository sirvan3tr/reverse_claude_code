function Ug1() {
    let A = Qi();
    if (!A) return {};
    let Q = new $g1.HttpsProxyAgent(A),
        B = new SlQ.NodeHttpHandler({
            httpAgent: Q,
            httpsAgent: Q
        });
    return {
        requestHandler: B,
        credentials: PlQ.defaultProvider({
            clientConfig: {
                requestHandler: B
            }
        })
    }
}
