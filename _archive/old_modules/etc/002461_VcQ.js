var VcQ = U((z1G, KcQ) => {
    var {
        maxNameValuePairSize: sK8,
        maxAttributeValueSize: tK8
    } = ZcQ(), {
        isCTLExcludingHtab: eK8
    } = Zg1(), {
        collectASequenceOfCodePointsFast: aoA
    } = vU(), AV8 = LA("node:assert");

    function QV8(A) {
        if (eK8(A)) return null;
        let Q = "",
            B = "",
            G = "",
            Z = "";
        if (A.includes(";")) {
            let Y = {
                position: 0
            };
            Q = aoA(";", A, Y), B = A.slice(Y.position)
        } else Q = A;
        if (!Q.includes("=")) Z = Q;
        else {
            let Y = {
                position: 0
            };
            G = aoA("=", Q, Y), Z = Q.slice(Y.position + 1)
        }
        if (G = G.trim(), Z = Z.trim(), G.length + Z.length > sK8) return null;
        return {
            name: G,
            value: Z,
            ...ZZA(B)
        }
    }

    function ZZA(A, Q = {}) {
        if (A.length === 0) return Q;
        AV8(A[0] === ";"), A = A.slice(1);
        let B = "";
        if (A.includes(";")) B = aoA(";", A, {
            position: 0
        }), A = A.slice(B.length);
        else B = A, A = "";
        let G = "",
            Z = "";
        if (B.includes("=")) {
            let J = {
                position: 0
            };
            G = aoA("=", B, J), Z = B.slice(J.position + 1)
        } else G = B;
        if (G = G.trim(), Z = Z.trim(), Z.length > tK8) return ZZA(A, Q);
        let Y = G.toLowerCase();
        if (Y === "expires") {
            let J = new Date(Z);
            Q.expires = J
        } else if (Y === "max-age") {
            let J = Z.charCodeAt(0);
            if ((J < 48 || J > 57) && Z[0] !== "-") return ZZA(A, Q);
            if (!/^\d+$/.test(Z)) return ZZA(A, Q);
            let X = Number(Z);
            Q.maxAge = X
        } else if (Y === "domain") {
            let J = Z;
            if (J[0] === ".") J = J.slice(1);
            J = J.toLowerCase(), Q.domain = J
        } else if (Y === "path") {
            let J = "";
            if (Z.length === 0 || Z[0] !== "/") J = "/";
            else J = Z;
            Q.path = J
        } else if (Y === "secure") Q.secure = !0;
        else if (Y === "httponly") Q.httpOnly = !0;
        else if (Y === "samesite") {
            let J = "Default",
                X = Z.toLowerCase();
            if (X.includes("none")) J = "None";
            if (X.includes("strict")) J = "Strict";
            if (X.includes("lax")) J = "Lax";
            Q.sameSite = J
        } else Q.unparsed ??= [], Q.unparsed.push(`${G}=${Z}`);
        return ZZA(A, Q)
    }
    KcQ.exports = {
        parseSetCookie: QV8,
        parseUnparsedAttributes: ZZA
    }
});
