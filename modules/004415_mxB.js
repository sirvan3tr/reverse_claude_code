function mxB(A, Q, B) {
    if (A.agent) return;
    let Z = new URL(A.url).protocol !== "https:";
    if (A.tlsSettings) fT.warning("TLS settings are not supported in combination with custom Proxy, certificates provided to the client will be ignored.");
    let Y = A.headers.toJSON();
    if (Z) {
        if (!Q.httpProxyAgent) Q.httpProxyAgent = new pxB.HttpProxyAgent(B, {
            headers: Y
        });
        A.agent = Q.httpProxyAgent
    } else {
        if (!Q.httpsProxyAgent) Q.httpsProxyAgent = new dxB.HttpsProxyAgent(B, {
            headers: Y
        });
        A.agent = Q.httpsProxyAgent
    }
}

