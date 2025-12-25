var L$ = U((ZF2) => {
    Object.defineProperty(ZF2, "__esModule", {
        value: !0
    });
    ZF2.parseUri = Vz5;
    ZF2.splitHostPort = Hz5;
    ZF2.combineHostPort = Dz5;
    ZF2.uriToString = Fz5;
    var Kz5 = /^(?:([A-Za-z0-9+.-]+):)?(?:\/\/([^/]*)\/)?(.+)$/;

    function Vz5(A) {
        let Q = Kz5.exec(A);
        if (Q === null) return null;
        return {
            scheme: Q[1],
            authority: Q[2],
            path: Q[3]
        }
    }
    var GF2 = /^\d+$/;

    function Hz5(A) {
        if (A.startsWith("[")) {
            let Q = A.indexOf("]");
            if (Q === -1) return null;
            let B = A.substring(1, Q);
            if (B.indexOf(":") === -1) return null;
            if (A.length > Q + 1)
                if (A[Q + 1] === ":") {
                    let G = A.substring(Q + 2);
                    if (GF2.test(G)) return {
                        host: B,
                        port: +G
                    };
                    else return null
                } else return null;
            else return {
                host: B
            }
        } else {
            let Q = A.split(":");
            if (Q.length === 2)
                if (GF2.test(Q[1])) return {
                    host: Q[0],
                    port: +Q[1]
                };
                else return null;
            else return {
                host: A
            }
        }
    }

    function Dz5(A) {
        if (A.port === void 0) return A.host;
        else if (A.host.includes(":")) return `[${A.host}]:${A.port}`;
        else return `${A.host}:${A.port}`
    }

    function Fz5(A) {
        let Q = "";
        if (A.scheme !== void 0) Q += A.scheme + ":";
        if (A.authority !== void 0) Q += "//" + A.authority + "/";
        return Q += A.path, Q
    }
});
