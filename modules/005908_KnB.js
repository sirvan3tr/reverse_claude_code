var KnB = U((JAZ, WnB) => {
    var {
        HEX: vh3
    } = BnB(), kh3 = /^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u;

    function JnB(A) {
        if (InB(A, ".") < 3) return {
            host: A,
            isIPV4: !1
        };
        let Q = A.match(kh3) || [],
            [B] = Q;
        if (B) return {
            host: fh3(B, "."),
            isIPV4: !0
        };
        else return {
            host: A,
            isIPV4: !1
        }
    }

    function J80(A, Q = !1) {
        let B = "",
            G = !0;
        for (let Z of A) {
            if (vh3[Z] === void 0) return;
            if (Z !== "0" && G === !0) G = !1;
            if (!G) B += Z
        }
        if (Q && B.length === 0) B = "0";
        return B
    }

    function bh3(A) {
        let Q = 0,
            B = {
                error: !1,
                address: "",
                zone: ""
            },
            G = [],
            Z = [],
            Y = !1,
            J = !1,
            X = !1;

        function I() {
            if (Z.length) {
                if (Y === !1) {
                    let W = J80(Z);
                    if (W !== void 0) G.push(W);
                    else return B.error = !0, !1
                }
                Z.length = 0
            }
            return !0
        }
        for (let W = 0; W < A.length; W++) {
            let K = A[W];
            if (K === "[" || K === "]") continue;
            if (K === ":") {
                if (J === !0) X = !0;
                if (!I()) break;
                if (Q++, G.push(":"), Q > 7) {
                    B.error = !0;
                    break
                }
                if (W - 1 >= 0 && A[W - 1] === ":") J = !0;
                continue
            } else if (K === "%") {
                if (!I()) break;
                Y = !0
            } else {
                Z.push(K);
                continue
            }
        }
        if (Z.length)
            if (Y) B.zone = Z.join("");
            else if (X) G.push(Z.join(""));
        else G.push(J80(Z));
        return B.address = G.join(""), B
    }

    function XnB(A) {
        if (InB(A, ":") < 2) return {
            host: A,
            isIPV6: !1
        };
        let Q = bh3(A);
        if (!Q.error) {
            let {
                address: B,
                address: G
            } = Q;
            if (Q.zone) B += "%" + Q.zone, G += "%25" + Q.zone;
            return {
                host: B,
                escapedHost: G,
                isIPV6: !0
            }
        } else return {
            host: A,
            isIPV6: !1
        }
    }

    function fh3(A, Q) {
        let B = "",
            G = !0,
            Z = A.length;
        for (let Y = 0; Y < Z; Y++) {
            let J = A[Y];
            if (J === "0" && G) {
                if (Y + 1 <= Z && A[Y + 1] === Q || Y + 1 === Z) B += J, G = !1
            } else {
                if (J === Q) G = !0;
                else G = !1;
                B += J
            }
        }
        return B
    }

    function InB(A, Q) {
        let B = 0;
        for (let G = 0; G < A.length; G++)
            if (A[G] === Q) B++;
        return B
    }
    var GnB = /^\.\.?\//u,
        ZnB = /^\/\.(?:\/|$)/u,
        YnB = /^\/\.\.(?:\/|$)/u,
        hh3 = /^\/?(?:.|\n)*?(?=\/|$)/u;

    function gh3(A) {
        let Q = [];
        while (A.length)
            if (A.match(GnB)) A = A.replace(GnB, "");
            else if (A.match(ZnB)) A = A.replace(ZnB, "/");
        else if (A.match(YnB)) A = A.replace(YnB, "/"), Q.pop();
        else if (A === "." || A === "..") A = "";
        else {
            let B = A.match(hh3);
            if (B) {
                let G = B[0];
                A = A.slice(G.length), Q.push(G)
            } else throw Error("Unexpected dot segment condition")
        }
        return Q.join("")
    }

    function uh3(A, Q) {
        let B = Q !== !0 ? escape : unescape;
        if (A.scheme !== void 0) A.scheme = B(A.scheme);
        if (A.userinfo !== void 0) A.userinfo = B(A.userinfo);
        if (A.host !== void 0) A.host = B(A.host);
        if (A.path !== void 0) A.path = B(A.path);
        if (A.query !== void 0) A.query = B(A.query);
        if (A.fragment !== void 0) A.fragment = B(A.fragment);
        return A
    }

    function mh3(A) {
        let Q = [];
        if (A.userinfo !== void 0) Q.push(A.userinfo), Q.push("@");
        if (A.host !== void 0) {
            let B = unescape(A.host),
                G = JnB(B);
            if (G.isIPV4) B = G.host;
            else {
                let Z = XnB(G.host);
                if (Z.isIPV6 === !0) B = `[${Z.escapedHost}]`;
                else B = A.host
            }
            Q.push(B)
        }
        if (typeof A.port === "number" || typeof A.port === "string") Q.push(":"), Q.push(String(A.port));
        return Q.length ? Q.join("") : void 0
    }
    WnB.exports = {
        recomposeAuthority: mh3,
        normalizeComponentEncoding: uh3,
        removeDotSegments: gh3,
        normalizeIPv4: JnB,
        normalizeIPv6: XnB,
        stringArrayToHexStripped: J80
    }
});
