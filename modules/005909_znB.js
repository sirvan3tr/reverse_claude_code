var znB = U((XAZ, EnB) => {
    var dh3 = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu,
        ph3 = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu;

    function VnB(A) {
        return typeof A.secure === "boolean" ? A.secure : String(A.scheme).toLowerCase() === "wss"
    }

    function HnB(A) {
        if (!A.host) A.error = A.error || "HTTP URIs must have a host.";
        return A
    }

    function DnB(A) {
        let Q = String(A.scheme).toLowerCase() === "https";
        if (A.port === (Q ? 443 : 80) || A.port === "") A.port = void 0;
        if (!A.path) A.path = "/";
        return A
    }

    function ch3(A) {
        return A.secure = VnB(A), A.resourceName = (A.path || "/") + (A.query ? "?" + A.query : ""), A.path = void 0, A.query = void 0, A
    }

    function lh3(A) {
        if (A.port === (VnB(A) ? 443 : 80) || A.port === "") A.port = void 0;
        if (typeof A.secure === "boolean") A.scheme = A.secure ? "wss" : "ws", A.secure = void 0;
        if (A.resourceName) {
            let [Q, B] = A.resourceName.split("?");
            A.path = Q && Q !== "/" ? Q : void 0, A.query = B, A.resourceName = void 0
        }
        return A.fragment = void 0, A
    }

    function ih3(A, Q) {
        if (!A.path) return A.error = "URN can not be parsed", A;
        let B = A.path.match(ph3);
        if (B) {
            let G = Q.scheme || A.scheme || "urn";
            A.nid = B[1].toLowerCase(), A.nss = B[2];
            let Z = `${G}:${Q.nid||A.nid}`,
                Y = X80[Z];
            if (A.path = void 0, Y) A = Y.parse(A, Q)
        } else A.error = A.error || "URN can not be parsed.";
        return A
    }

    function nh3(A, Q) {
        let B = Q.scheme || A.scheme || "urn",
            G = A.nid.toLowerCase(),
            Z = `${B}:${Q.nid||G}`,
            Y = X80[Z];
        if (Y) A = Y.serialize(A, Q);
        let J = A,
            X = A.nss;
        return J.path = `${G||Q.nid}:${X}`, Q.skipEscape = !0, J
    }

    function ah3(A, Q) {
        let B = A;
        if (B.uuid = B.nss, B.nss = void 0, !Q.tolerant && (!B.uuid || !dh3.test(B.uuid))) B.error = B.error || "UUID is not valid.";
        return B
    }

    function oh3(A) {
        let Q = A;
        return Q.nss = (A.uuid || "").toLowerCase(), Q
    }
    var FnB = {
            scheme: "http",
            domainHost: !0,
            parse: HnB,
            serialize: DnB
        },
        rh3 = {
            scheme: "https",
            domainHost: FnB.domainHost,
            parse: HnB,
            serialize: DnB
        },
        J61 = {
            scheme: "ws",
            domainHost: !0,
            parse: ch3,
            serialize: lh3
        },
        sh3 = {
            scheme: "wss",
            domainHost: J61.domainHost,
            parse: J61.parse,
            serialize: J61.serialize
        },
        th3 = {
            scheme: "urn",
            parse: ih3,
            serialize: nh3,
            skipNormalize: !0
        },
        eh3 = {
            scheme: "urn:uuid",
            parse: ah3,
            serialize: oh3,
            skipNormalize: !0
        },
        X80 = {
            http: FnB,
            https: rh3,
            ws: J61,
            wss: sh3,
            urn: th3,
            "urn:uuid": eh3
        };
    EnB.exports = X80
});
