var K80 = U((IAZ, I61) => {
    var {
        normalizeIPv6: Ag3,
        normalizeIPv4: Qg3,
        removeDotSegments: yjA,
        recomposeAuthority: Bg3,
        normalizeComponentEncoding: X61
    } = KnB(), I80 = znB();

    function Gg3(A, Q) {
        if (typeof A === "string") A = Jk(ru(A, Q), Q);
        else if (typeof A === "object") A = ru(Jk(A, Q), Q);
        return A
    }

    function Zg3(A, Q, B) {
        let G = Object.assign({
                scheme: "null"
            }, B),
            Z = CnB(ru(A, G), ru(Q, G), G, !0);
        return Jk(Z, {
            ...G,
            skipEscape: !0
        })
    }

    function CnB(A, Q, B, G) {
        let Z = {};
        if (!G) A = ru(Jk(A, B), B), Q = ru(Jk(Q, B), B);
        if (B = B || {}, !B.tolerant && Q.scheme) Z.scheme = Q.scheme, Z.userinfo = Q.userinfo, Z.host = Q.host, Z.port = Q.port, Z.path = yjA(Q.path || ""), Z.query = Q.query;
        else {
            if (Q.userinfo !== void 0 || Q.host !== void 0 || Q.port !== void 0) Z.userinfo = Q.userinfo, Z.host = Q.host, Z.port = Q.port, Z.path = yjA(Q.path || ""), Z.query = Q.query;
            else {
                if (!Q.path)
                    if (Z.path = A.path, Q.query !== void 0) Z.query = Q.query;
                    else Z.query = A.query;
                else {
                    if (Q.path.charAt(0) === "/") Z.path = yjA(Q.path);
                    else {
                        if ((A.userinfo !== void 0 || A.host !== void 0 || A.port !== void 0) && !A.path) Z.path = "/" + Q.path;
                        else if (!A.path) Z.path = Q.path;
                        else Z.path = A.path.slice(0, A.path.lastIndexOf("/") + 1) + Q.path;
                        Z.path = yjA(Z.path)
                    }
                    Z.query = Q.query
                }
                Z.userinfo = A.userinfo, Z.host = A.host, Z.port = A.port
            }
            Z.scheme = A.scheme
        }
        return Z.fragment = Q.fragment, Z
    }

    function Yg3(A, Q, B) {
        if (typeof A === "string") A = unescape(A), A = Jk(X61(ru(A, B), !0), {
            ...B,
            skipEscape: !0
        });
        else if (typeof A === "object") A = Jk(X61(A, !0), {
            ...B,
            skipEscape: !0
        });
        if (typeof Q === "string") Q = unescape(Q), Q = Jk(X61(ru(Q, B), !0), {
            ...B,
            skipEscape: !0
        });
        else if (typeof Q === "object") Q = Jk(X61(Q, !0), {
            ...B,
            skipEscape: !0
        });
        return A.toLowerCase() === Q.toLowerCase()
    }

    function Jk(A, Q) {
        let B = {
                host: A.host,
                scheme: A.scheme,
                userinfo: A.userinfo,
                port: A.port,
                path: A.path,
                query: A.query,
                nid: A.nid,
                nss: A.nss,
                uuid: A.uuid,
                fragment: A.fragment,
                reference: A.reference,
                resourceName: A.resourceName,
                secure: A.secure,
                error: ""
            },
            G = Object.assign({}, Q),
            Z = [],
            Y = I80[(G.scheme || B.scheme || "").toLowerCase()];
        if (Y && Y.serialize) Y.serialize(B, G);
        if (B.path !== void 0)
            if (!G.skipEscape) {
                if (B.path = escape(B.path), B.scheme !== void 0) B.path = B.path.split("%3A").join(":")
            } else B.path = unescape(B.path);
        if (G.reference !== "suffix" && B.scheme) Z.push(B.scheme, ":");
        let J = Bg3(B);
        if (J !== void 0) {
            if (G.reference !== "suffix") Z.push("//");
            if (Z.push(J), B.path && B.path.charAt(0) !== "/") Z.push("/")
        }
        if (B.path !== void 0) {
            let X = B.path;
            if (!G.absolutePath && (!Y || !Y.absolutePath)) X = yjA(X);
            if (J === void 0) X = X.replace(/^\/\//u, "/%2F");
            Z.push(X)
        }
        if (B.query !== void 0) Z.push("?", B.query);
        if (B.fragment !== void 0) Z.push("#", B.fragment);
        return Z.join("")
    }
    var Jg3 = Array.from({
        length: 127
    }, (A, Q) => /[^!"$&'()*+,\-.;=_`a-z{}~]/u.test(String.fromCharCode(Q)));

    function Xg3(A) {
        let Q = 0;
        for (let B = 0, G = A.length; B < G; ++B)
            if (Q = A.charCodeAt(B), Q > 126 || Jg3[Q]) return !0;
        return !1
    }
    var Ig3 = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;

    function ru(A, Q) {
        let B = Object.assign({}, Q),
            G = {
                scheme: void 0,
                userinfo: void 0,
                host: "",
                port: void 0,
                path: "",
                query: void 0,
                fragment: void 0
            },
            Z = A.indexOf("%") !== -1,
            Y = !1;
        if (B.reference === "suffix") A = (B.scheme ? B.scheme + ":" : "") + "//" + A;
        let J = A.match(Ig3);
        if (J) {
            if (G.scheme = J[1], G.userinfo = J[3], G.host = J[4], G.port = parseInt(J[5], 10), G.path = J[6] || "", G.query = J[7], G.fragment = J[8], isNaN(G.port)) G.port = J[5];
            if (G.host) {
                let I = Qg3(G.host);
                if (I.isIPV4 === !1) {
                    let W = Ag3(I.host);
                    G.host = W.host.toLowerCase(), Y = W.isIPV6
                } else G.host = I.host, Y = !0
            }
            if (G.scheme === void 0 && G.userinfo === void 0 && G.host === void 0 && G.port === void 0 && G.query === void 0 && !G.path) G.reference = "same-document";
            else if (G.scheme === void 0) G.reference = "relative";
            else if (G.fragment === void 0) G.reference = "absolute";
            else G.reference = "uri";
            if (B.reference && B.reference !== "suffix" && B.reference !== G.reference) G.error = G.error || "URI is not a " + B.reference + " reference.";
            let X = I80[(B.scheme || G.scheme || "").toLowerCase()];
            if (!B.unicodeSupport && (!X || !X.unicodeSupport)) {
                if (G.host && (B.domainHost || X && X.domainHost) && Y === !1 && Xg3(G.host)) try {
                    G.host = URL.domainToASCII(G.host.toLowerCase())
                } catch (I) {
                    G.error = G.error || "Host's domain name can not be converted to ASCII: " + I
                }
            }
            if (!X || X && !X.skipNormalize) {
                if (Z && G.scheme !== void 0) G.scheme = unescape(G.scheme);
                if (Z && G.host !== void 0) G.host = unescape(G.host);
                if (G.path) G.path = escape(unescape(G.path));
                if (G.fragment) G.fragment = encodeURI(decodeURIComponent(G.fragment))
            }
            if (X && X.parse) X.parse(G, B)
        } else G.error = G.error || "URI can not be parsed.";
        return G
    }
    var W80 = {
        SCHEMES: I80,
        normalize: Gg3,
        resolve: Zg3,
        resolveComponents: CnB,
        equal: Yg3,
        serialize: Jk,
        parse: ru
    };
    I61.exports = W80;
    I61.exports.default = W80;
    I61.exports.fastUri = W80
});
