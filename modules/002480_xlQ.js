function xlQ(A) {
    let Q = dj(),
        B = {
            ...Q && {
                cert: Q.cert,
                key: Q.key,
                passphrase: Q.passphrase
            }
        };
    if (F0(process.env.CLAUDE_CODE_PROXY_RESOLVES_HOSTS)) B.lookup = (G, Z, Y) => {
        Y(null, G, zD8(Z))
    };
    return new $g1.HttpsProxyAgent(A, B)
}

