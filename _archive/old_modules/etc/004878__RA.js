class _RA {
    static getNetworkResponse(A, Q, B) {
        return {
            headers: A,
            body: Q,
            status: B
        }
    }
    static urlToHttpOptions(A) {
        let Q = {
            protocol: A.protocol,
            hostname: A.hostname && A.hostname.startsWith("[") ? A.hostname.slice(1, -1) : A.hostname,
            hash: A.hash,
            search: A.search,
            pathname: A.pathname,
            path: `${A.pathname||""}${A.search||""}`,
            href: A.href
        };
        if (A.port !== "") Q.port = Number(A.port);
        if (A.username || A.password) Q.auth = `${decodeURIComponent(A.username)}:${decodeURIComponent(A.password)}`;
        return Q
    }
}
