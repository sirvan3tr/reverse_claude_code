var GqB = U((IwG, BqB) => {
    var {
        defineProperty: I01,
        getOwnPropertyDescriptor: b73,
        getOwnPropertyNames: f73
    } = Object, h73 = Object.prototype.hasOwnProperty, LK = (A, Q) => I01(A, "name", {
        value: Q,
        configurable: !0
    }), g73 = (A, Q) => {
        for (var B in Q) I01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, u73 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of f73(Q))
                if (!h73.call(A, Z) && Z !== B) I01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = b73(Q, Z)) || G.enumerable
                })
        }
        return A
    }, m73 = (A) => u73(I01({}, "__esModule", {
        value: !0
    }), A), dwB = {};
    g73(dwB, {
        SignatureV4: () => FG3,
        clearCredentialCache: () => ZG3,
        createScope: () => J01,
        getCanonicalHeaders: () => Go1,
        getCanonicalQuery: () => rwB,
        getPayloadHash: () => X01,
        getSigningKey: () => owB,
        moveHeadersToQuery: () => AqB,
        prepareRequest: () => Yo1
    });
    BqB.exports = m73(dwB);
    var hwB = zwB(),
        Ao1 = wOA(),
        d73 = "X-Amz-Algorithm",
        p73 = "X-Amz-Credential",
        pwB = "X-Amz-Date",
        c73 = "X-Amz-SignedHeaders",
        l73 = "X-Amz-Expires",
        cwB = "X-Amz-Signature",
        lwB = "X-Amz-Security-Token",
        iwB = "authorization",
        nwB = pwB.toLowerCase(),
        i73 = "date",
        n73 = [iwB, nwB, i73],
        a73 = cwB.toLowerCase(),
        Bo1 = "x-amz-content-sha256",
        o73 = lwB.toLowerCase(),
        r73 = {
            authorization: !0,
            "cache-control": !0,
            connection: !0,
            expect: !0,
            from: !0,
            "keep-alive": !0,
            "max-forwards": !0,
            pragma: !0,
            referer: !0,
            te: !0,
            trailer: !0,
            "transfer-encoding": !0,
            upgrade: !0,
            "user-agent": !0,
            "x-amzn-trace-id": !0
        },
        s73 = /^proxy-/,
        t73 = /^sec-/,
        Qo1 = "AWS4-HMAC-SHA256",
        e73 = "AWS4-HMAC-SHA256-PAYLOAD",
        AG3 = "UNSIGNED-PAYLOAD",
        QG3 = 50,
        awB = "aws4_request",
        BG3 = 604800,
        Vn = ywB(),
        GG3 = wOA(),
        jJA = {},
        Y01 = [],
        J01 = LK((A, Q, B) => `${A}/${Q}/${B}/${awB}`, "createScope"),
        owB = LK(async (A, Q, B, G, Z) => {
            let Y = await gwB(A, Q.secretAccessKey, Q.accessKeyId),
                J = `${B}:${G}:${Z}:${(0,Vn.toHex)(Y)}:${Q.sessionToken}`;
            if (J in jJA) return jJA[J];
            Y01.push(J);
            while (Y01.length > QG3) delete jJA[Y01.shift()];
            let X = `AWS4${Q.secretAccessKey}`;
            for (let I of [B, G, Z, awB]) X = await gwB(A, X, I);
            return jJA[J] = X
        }, "getSigningKey"),
        ZG3 = LK(() => {
            Y01.length = 0, Object.keys(jJA).forEach((A) => {
                delete jJA[A]
            })
        }, "clearCredentialCache"),
        gwB = LK((A, Q, B) => {
            let G = new A(Q);
            return G.update((0, GG3.toUint8Array)(B)), G.digest()
        }, "hmac"),
        Go1 = LK(({
            headers: A
        }, Q, B) => {
            let G = {};
            for (let Z of Object.keys(A).sort()) {
                if (A[Z] == null) continue;
                let Y = Z.toLowerCase();
                if (Y in r73 || (Q == null ? void 0 : Q.has(Y)) || s73.test(Y) || t73.test(Y)) {
                    if (!B || B && !B.has(Y)) continue
                }
                G[Y] = A[Z].trim().replace(/\s+/g, " ")
            }
            return G
        }, "getCanonicalHeaders"),
        qOA = fwB(),
        rwB = LK(({
            query: A = {}
        }) => {
            let Q = [],
                B = {};
            for (let G of Object.keys(A).sort()) {
                if (G.toLowerCase() === a73) continue;
                Q.push(G);
                let Z = A[G];
                if (typeof Z === "string") B[G] = `${(0,qOA.escapeUri)(G)}=${(0,qOA.escapeUri)(Z)}`;
                else if (Array.isArray(Z)) B[G] = Z.slice(0).reduce((Y, J) => Y.concat([`${(0,qOA.escapeUri)(G)}=${(0,qOA.escapeUri)(J)}`]), []).sort().join("&")
            }
            return Q.map((G) => B[G]).filter((G) => G).join("&")
        }, "getCanonicalQuery"),
        YG3 = oa1(),
        JG3 = wOA(),
        X01 = LK(async ({
            headers: A,
            body: Q
        }, B) => {
            for (let G of Object.keys(A))
                if (G.toLowerCase() === Bo1) return A[G];
            if (Q == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof Q === "string" || ArrayBuffer.isView(Q) || (0, YG3.isArrayBuffer)(Q)) {
                let G = new B;
                return G.update((0, JG3.toUint8Array)(Q)), (0, Vn.toHex)(await G.digest())
            }
            return AG3
        }, "getPayloadHash"),
        uwB = wOA(),
        swB = class {
            format(Q) {
                let B = [];
                for (let Y of Object.keys(Q)) {
                    let J = (0, uwB.fromUtf8)(Y);
                    B.push(Uint8Array.from([J.byteLength]), J, this.formatHeaderValue(Q[Y]))
                }
                let G = new Uint8Array(B.reduce((Y, J) => Y + J.byteLength, 0)),
                    Z = 0;
                for (let Y of B) G.set(Y, Z), Z += Y.byteLength;
                return G
            }
            formatHeaderValue(Q) {
                switch (Q.type) {
                    case "boolean":
                        return Uint8Array.from([Q.value ? 0 : 1]);
                    case "byte":
                        return Uint8Array.from([2, Q.value]);
                    case "short":
                        let B = new DataView(new ArrayBuffer(3));
                        return B.setUint8(0, 3), B.setInt16(1, Q.value, !1), new Uint8Array(B.buffer);
                    case "integer":
                        let G = new DataView(new ArrayBuffer(5));
                        return G.setUint8(0, 4), G.setInt32(1, Q.value, !1), new Uint8Array(G.buffer);
                    case "long":
                        let Z = new Uint8Array(9);
                        return Z[0] = 5, Z.set(Q.value.bytes, 1), Z;
                    case "binary":
                        let Y = new DataView(new ArrayBuffer(3 + Q.value.byteLength));
                        Y.setUint8(0, 6), Y.setUint16(1, Q.value.byteLength, !1);
                        let J = new Uint8Array(Y.buffer);
                        return J.set(Q.value, 3), J;
                    case "string":
                        let X = (0, uwB.fromUtf8)(Q.value),
                            I = new DataView(new ArrayBuffer(3 + X.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, X.byteLength, !1);
                        let W = new Uint8Array(I.buffer);
                        return W.set(X, 3), W;
                    case "timestamp":
                        let K = new Uint8Array(9);
                        return K[0] = 8, K.set(WG3.fromNumber(Q.value.valueOf()).bytes, 1), K;
                    case "uuid":
                        if (!IG3.test(Q.value)) throw Error(`Invalid UUID received: ${Q.value}`);
                        let V = new Uint8Array(17);
                        return V[0] = 9, V.set((0, Vn.fromHex)(Q.value.replace(/\-/g, "")), 1), V
                }
            }
        };
    LK(swB, "HeaderFormatter");
    var XG3 = swB,
        IG3 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        twB = class A {
            constructor(Q) {
                if (this.bytes = Q, Q.byteLength !== 8) throw Error("Int64 buffers must be exactly 8 bytes")
            }
            static fromNumber(Q) {
                if (Q > 9223372036854776000 || Q < -9223372036854776000) throw Error(`${Q} is too large (or, if negative, too small) to represent as an Int64`);
                let B = new Uint8Array(8);
                for (let G = 7, Z = Math.abs(Math.round(Q)); G > -1 && Z > 0; G--, Z /= 256) B[G] = Z;
                if (Q < 0) Zo1(B);
                return new A(B)
            }
            valueOf() {
                let Q = this.bytes.slice(0),
                    B = Q[0] & 128;
                if (B) Zo1(Q);
                return parseInt((0, Vn.toHex)(Q), 16) * (B ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };
    LK(twB, "Int64");
    var WG3 = twB;

    function Zo1(A) {
        for (let Q = 0; Q < 8; Q++) A[Q] ^= 255;
        for (let Q = 7; Q > -1; Q--)
            if (A[Q]++, A[Q] !== 0) break
    }
    LK(Zo1, "negate");
    var KG3 = LK((A, Q) => {
            A = A.toLowerCase();
            for (let B of Object.keys(Q))
                if (A === B.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        ewB = LK(({
            headers: A,
            query: Q,
            ...B
        }) => ({
            ...B,
            headers: {
                ...A
            },
            query: Q ? VG3(Q) : void 0
        }), "cloneRequest"),
        VG3 = LK((A) => Object.keys(A).reduce((Q, B) => {
            let G = A[B];
            return {
                ...Q,
                [B]: Array.isArray(G) ? [...G] : G
            }
        }, {}), "cloneQuery"),
        AqB = LK((A, Q = {}) => {
            var B;
            let {
                headers: G,
                query: Z = {}
            } = typeof A.clone === "function" ? A.clone() : ewB(A);
            for (let Y of Object.keys(G)) {
                let J = Y.toLowerCase();
                if (J.slice(0, 6) === "x-amz-" && !((B = Q.unhoistableHeaders) == null ? void 0 : B.has(J))) Z[Y] = G[Y], delete G[Y]
            }
            return {
                ...A,
                headers: G,
                query: Z
            }
        }, "moveHeadersToQuery"),
        Yo1 = LK((A) => {
            A = typeof A.clone === "function" ? A.clone() : ewB(A);
            for (let Q of Object.keys(A.headers))
                if (n73.indexOf(Q.toLowerCase()) > -1) delete A.headers[Q];
            return A
        }, "prepareRequest"),
        HG3 = LK((A) => DG3(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        DG3 = LK((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        QqB = class {
            constructor({
                applyChecksum: Q,
                credentials: B,
                region: G,
                service: Z,
                sha256: Y,
                uriEscapePath: J = !0
            }) {
                this.headerFormatter = new XG3, this.service = Z, this.sha256 = Y, this.uriEscapePath = J, this.applyChecksum = typeof Q === "boolean" ? Q : !0, this.regionProvider = (0, hwB.normalizeProvider)(G), this.credentialProvider = (0, hwB.normalizeProvider)(B)
            }
            async presign(Q, B = {}) {
                let {
                    signingDate: G = new Date,
                    expiresIn: Z = 3600,
                    unsignableHeaders: Y,
                    unhoistableHeaders: J,
                    signableHeaders: X,
                    signingRegion: I,
                    signingService: W
                } = B, K = await this.credentialProvider();
                this.validateResolvedCredentials(K);
                let V = I ?? await this.regionProvider(),
                    {
                        longDate: H,
                        shortDate: D
                    } = Z01(G);
                if (Z > BG3) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let F = J01(D, V, W ?? this.service),
                    E = AqB(Yo1(Q), {
                        unhoistableHeaders: J
                    });
                if (K.sessionToken) E.query[lwB] = K.sessionToken;
                E.query[d73] = Qo1, E.query[p73] = `${K.accessKeyId}/${F}`, E.query[pwB] = H, E.query[l73] = Z.toString(10);
                let z = Go1(E, Y, X);
                return E.query[c73] = mwB(z), E.query[cwB] = await this.getSignature(H, F, this.getSigningKey(K, V, D, W), this.createCanonicalRequest(E, z, await X01(Q, this.sha256))), E
            }
            async sign(Q, B) {
                if (typeof Q === "string") return this.signString(Q, B);
                else if (Q.headers && Q.payload) return this.signEvent(Q, B);
                else if (Q.message) return this.signMessage(Q, B);
                else return this.signRequest(Q, B)
            }
            async signEvent({
                headers: Q,
                payload: B
            }, {
                signingDate: G = new Date,
                priorSignature: Z,
                signingRegion: Y,
                signingService: J
            }) {
                let X = Y ?? await this.regionProvider(),
                    {
                        shortDate: I,
                        longDate: W
                    } = Z01(G),
                    K = J01(I, X, J ?? this.service),
                    V = await X01({
                        headers: {},
                        body: B
                    }, this.sha256),
                    H = new this.sha256;
                H.update(Q);
                let D = (0, Vn.toHex)(await H.digest()),
                    F = [e73, W, K, Z, D, V].join(`
`);
                return this.signString(F, {
                    signingDate: G,
                    signingRegion: X,
                    signingService: J
                })
            }
            async signMessage(Q, {
                signingDate: B = new Date,
                signingRegion: G,
                signingService: Z
            }) {
                return this.signEvent({
                    headers: this.headerFormatter.format(Q.message.headers),
                    payload: Q.message.body
                }, {
                    signingDate: B,
                    signingRegion: G,
                    signingService: Z,
                    priorSignature: Q.priorSignature
                }).then((J) => {
                    return {
                        message: Q.message,
                        signature: J
                    }
                })
            }
            async signString(Q, {
                signingDate: B = new Date,
                signingRegion: G,
                signingService: Z
            } = {}) {
                let Y = await this.credentialProvider();
                this.validateResolvedCredentials(Y);
                let J = G ?? await this.regionProvider(),
                    {
                        shortDate: X
                    } = Z01(B),
                    I = new this.sha256(await this.getSigningKey(Y, J, X, Z));
                return I.update((0, Ao1.toUint8Array)(Q)), (0, Vn.toHex)(await I.digest())
            }
            async signRequest(Q, {
                signingDate: B = new Date,
                signableHeaders: G,
                unsignableHeaders: Z,
                signingRegion: Y,
                signingService: J
            } = {}) {
                let X = await this.credentialProvider();
                this.validateResolvedCredentials(X);
                let I = Y ?? await this.regionProvider(),
                    W = Yo1(Q),
                    {
                        longDate: K,
                        shortDate: V
                    } = Z01(B),
                    H = J01(V, I, J ?? this.service);
                if (W.headers[nwB] = K, X.sessionToken) W.headers[o73] = X.sessionToken;
                let D = await X01(W, this.sha256);
                if (!KG3(Bo1, W.headers) && this.applyChecksum) W.headers[Bo1] = D;
                let F = Go1(W, Z, G),
                    E = await this.getSignature(K, H, this.getSigningKey(X, I, V, J), this.createCanonicalRequest(W, F, D));
                return W.headers[iwB] = `${Qo1} Credential=${X.accessKeyId}/${H}, SignedHeaders=${mwB(F)}, Signature=${E}`, W
            }
            createCanonicalRequest(Q, B, G) {
                let Z = Object.keys(B).sort();
                return `${Q.method}
${this.getCanonicalPath(Q)}
${rwB(Q)}
${Z.map((Y)=>`${Y}:${B[Y]}`).join(`
`)}

${Z.join(";")}
${G}`
            }
            async createStringToSign(Q, B, G) {
                let Z = new this.sha256;
                Z.update((0, Ao1.toUint8Array)(G));
                let Y = await Z.digest();
                return `${Qo1}
${Q}
${B}
${(0,Vn.toHex)(Y)}`
            }
            getCanonicalPath({
                path: Q
            }) {
                if (this.uriEscapePath) {
                    let B = [];
                    for (let Y of Q.split("/")) {
                        if ((Y == null ? void 0 : Y.length) === 0) continue;
                        if (Y === ".") continue;
                        if (Y === "..") B.pop();
                        else B.push(Y)
                    }
                    let G = `${(Q==null?void 0:Q.startsWith("/"))?"/":""}${B.join("/")}${B.length>0&&(Q==null?void 0:Q.endsWith("/"))?"/":""}`;
                    return (0, qOA.escapeUri)(G).replace(/%2F/g, "/")
                }
                return Q
            }
            async getSignature(Q, B, G, Z) {
                let Y = await this.createStringToSign(Q, B, Z),
                    J = new this.sha256(await G);
                return J.update((0, Ao1.toUint8Array)(Y)), (0, Vn.toHex)(await J.digest())
            }
            getSigningKey(Q, B, G, Z) {
                return owB(this.sha256, Q, G, B, Z || this.service)
            }
            validateResolvedCredentials(Q) {
                if (typeof Q !== "object" || typeof Q.accessKeyId !== "string" || typeof Q.secretAccessKey !== "string") throw Error("Resolved credential object is not valid")
            }
        };
    LK(QqB, "SignatureV4");
    var FG3 = QqB,
        Z01 = LK((A) => {
            let Q = HG3(A).replace(/[\-:]/g, "");
            return {
                longDate: Q,
                shortDate: Q.slice(0, 8)
            }
        }, "formatDate"),
        mwB = LK((A) => Object.keys(A).sort().join(";"), "getCanonicalHeaderList")
});
