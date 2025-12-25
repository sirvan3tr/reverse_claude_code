class B8 {
    get urlString() {
        return this._urlString
    }
    constructor(A) {
        if (this._urlString = A, !this._urlString) throw zZ(qQA);
        if (!A.includes("#")) this._urlString = B8.canonicalizeUri(A)
    }
    static canonicalizeUri(A) {
        if (A) {
            let Q = A.toLowerCase();
            if (lZ.endsWith(Q, "?")) Q = Q.slice(0, -1);
            else if (lZ.endsWith(Q, "?/")) Q = Q.slice(0, -2);
            if (!lZ.endsWith(Q, "/")) Q += "/";
            return Q
        }
        return A
    }
    validateAsUri() {
        let A;
        try {
            A = this.getUrlComponents()
        } catch (Q) {
            throw zZ(pv)
        }
        if (!A.HostNameAndPort || !A.PathSegments) throw zZ(pv);
        if (!A.Protocol || A.Protocol.toLowerCase() !== "https:") throw zZ(wQA)
    }
    static appendQueryString(A, Q) {
        if (!Q) return A;
        return A.indexOf("?") < 0 ? `${A}?${Q}` : `${A}&${Q}`
    }
    static removeHashFromUrl(A) {
        return B8.canonicalizeUri(A.split("#")[0])
    }
    replaceTenantPath(A) {
        let Q = this.getUrlComponents(),
            B = Q.PathSegments;
        if (A && B.length !== 0 && (B[0] === Zw.COMMON || B[0] === Zw.ORGANIZATIONS)) B[0] = A;
        return B8.constructAuthorityUriFromObject(Q)
    }
    getUrlComponents() {
        let A = RegExp("^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?"),
            Q = this.urlString.match(A);
        if (!Q) throw zZ(pv);
        let B = {
                Protocol: Q[1],
                HostNameAndPort: Q[4],
                AbsolutePath: Q[5],
                QueryString: Q[7]
            },
            G = B.AbsolutePath.split("/");
        if (G = G.filter((Z) => Z && Z.length > 0), B.PathSegments = G, B.QueryString && B.QueryString.endsWith("/")) B.QueryString = B.QueryString.substring(0, B.QueryString.length - 1);
        return B
    }
    static getDomainFromUrl(A) {
        let Q = RegExp("^([^:/?#]+://)?([^/?#]*)"),
            B = A.match(Q);
        if (!B) throw zZ(pv);
        return B[2]
    }
    static getAbsoluteUrl(A, Q) {
        if (A[0] === c0.FORWARD_SLASH) {
            let G = new B8(Q).getUrlComponents();
            return G.Protocol + "//" + G.HostNameAndPort + A
        }
        return A
    }
    static constructAuthorityUriFromObject(A) {
        return new B8(A.Protocol + "//" + A.HostNameAndPort + "/" + A.PathSegments.join("/"))
    }
    static hashContainsKnownProperties(A) {
        return !!fe1(A)
    }
}
