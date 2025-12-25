var t_1 = U((Ja4) => {
    var Jl = lEQ(),
        YAA = kG(),
        rn4 = iEQ(),
        tEQ = OlA(),
        oEQ = TE(),
        MlA = aEQ(),
        eEQ = "X-Amz-Algorithm",
        AzQ = "X-Amz-Credential",
        c_1 = "X-Amz-Date",
        QzQ = "X-Amz-SignedHeaders",
        BzQ = "X-Amz-Expires",
        l_1 = "X-Amz-Signature",
        i_1 = "X-Amz-Security-Token",
        sn4 = "X-Amz-Region-Set",
        n_1 = "authorization",
        a_1 = c_1.toLowerCase(),
        GzQ = "date",
        ZzQ = [n_1, a_1, GzQ],
        YzQ = l_1.toLowerCase(),
        PlA = "x-amz-content-sha256",
        JzQ = i_1.toLowerCase(),
        tn4 = "host",
        XzQ = {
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
        IzQ = /^proxy-/,
        WzQ = /^sec-/,
        en4 = [/^proxy-/i, /^sec-/i],
        RlA = "AWS4-HMAC-SHA256",
        Aa4 = "AWS4-ECDSA-P256-SHA256",
        KzQ = "AWS4-HMAC-SHA256-PAYLOAD",
        VzQ = "UNSIGNED-PAYLOAD",
        HzQ = 50,
        o_1 = "aws4_request",
        DzQ = 604800,
        L7A = {},
        _lA = [],
        jlA = (A, Q, B) => `${A}/${Q}/${B}/${o_1}`,
        FzQ = async (A, Q, B, G, Z) => {
            let Y = await rEQ(A, Q.secretAccessKey, Q.accessKeyId),
                J = `${B}:${G}:${Z}:${Jl.toHex(Y)}:${Q.sessionToken}`;
            if (J in L7A) return L7A[J];
            _lA.push(J);
            while (_lA.length > HzQ) delete L7A[_lA.shift()];
            let X = `AWS4${Q.secretAccessKey}`;
            for (let I of [B, G, Z, o_1]) X = await rEQ(A, X, I);
            return L7A[J] = X
        }, Qa4 = () => {
            _lA.length = 0, Object.keys(L7A).forEach((A) => {
                delete L7A[A]
            })
        }, rEQ = (A, Q, B) => {
            let G = new A(Q);
            return G.update(YAA.toUint8Array(B)), G.digest()
        }, d_1 = ({
            headers: A
        }, Q, B) => {
            let G = {};
            for (let Z of Object.keys(A).sort()) {
                if (A[Z] == null) continue;
                let Y = Z.toLowerCase();
                if (Y in XzQ || Q?.has(Y) || IzQ.test(Y) || WzQ.test(Y)) {
                    if (!B || B && !B.has(Y)) continue
                }
                G[Y] = A[Z].trim().replace(/\s+/g, " ")
            }
            return G
        }, TlA = async ({
            headers: A,
            body: Q
        }, B) => {
            for (let G of Object.keys(A))
                if (G.toLowerCase() === PlA) return A[G];
            if (Q == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof Q === "string" || ArrayBuffer.isView(Q) || rn4.isArrayBuffer(Q)) {
                let G = new B;
                return G.update(YAA.toUint8Array(Q)), Jl.toHex(await G.digest())
            }
            return VzQ
        };
    class EzQ {
        format(A) {
            let Q = [];
            for (let Z of Object.keys(A)) {
                let Y = YAA.fromUtf8(Z);
                Q.push(Uint8Array.from([Y.byteLength]), Y, this.formatHeaderValue(A[Z]))
            }
            let B = new Uint8Array(Q.reduce((Z, Y) => Z + Y.byteLength, 0)),
                G = 0;
            for (let Z of Q) B.set(Z, G), G += Z.byteLength;
            return B
        }
        formatHeaderValue(A) {
            switch (A.type) {
                case "boolean":
                    return Uint8Array.from([A.value ? 0 : 1]);
                case "byte":
                    return Uint8Array.from([2, A.value]);
                case "short":
                    let Q = new DataView(new ArrayBuffer(3));
                    return Q.setUint8(0, 3), Q.setInt16(1, A.value, !1), new Uint8Array(Q.buffer);
                case "integer":
                    let B = new DataView(new ArrayBuffer(5));
                    return B.setUint8(0, 4), B.setInt32(1, A.value, !1), new Uint8Array(B.buffer);
                case "long":
                    let G = new Uint8Array(9);
                    return G[0] = 5, G.set(A.value.bytes, 1), G;
                case "binary":
                    let Z = new DataView(new ArrayBuffer(3 + A.value.byteLength));
                    Z.setUint8(0, 6), Z.setUint16(1, A.value.byteLength, !1);
                    let Y = new Uint8Array(Z.buffer);
                    return Y.set(A.value, 3), Y;
                case "string":
                    let J = YAA.fromUtf8(A.value),
                        X = new DataView(new ArrayBuffer(3 + J.byteLength));
                    X.setUint8(0, 7), X.setUint16(1, J.byteLength, !1);
                    let I = new Uint8Array(X.buffer);
                    return I.set(J, 3), I;
                case "timestamp":
                    let W = new Uint8Array(9);
                    return W[0] = 8, W.set(r_1.fromNumber(A.value.valueOf()).bytes, 1), W;
                case "uuid":
                    if (!Ba4.test(A.value)) throw Error(`Invalid UUID received: ${A.value}`);
                    let K = new Uint8Array(17);
                    return K[0] = 9, K.set(Jl.fromHex(A.value.replace(/\-/g, "")), 1), K
            }
        }
    }
    var Ba4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
    class r_1 {
        bytes;
        constructor(A) {
            if (this.bytes = A, A.byteLength !== 8) throw Error("Int64 buffers must be exactly 8 bytes")
        }
        static fromNumber(A) {
            if (A > 9223372036854776000 || A < -9223372036854776000) throw Error(`${A} is too large (or, if negative, too small) to represent as an Int64`);
            let Q = new Uint8Array(8);
            for (let B = 7, G = Math.abs(Math.round(A)); B > -1 && G > 0; B--, G /= 256) Q[B] = G;
            if (A < 0) sEQ(Q);
            return new r_1(Q)
        }
        valueOf() {
            let A = this.bytes.slice(0),
                Q = A[0] & 128;
            if (Q) sEQ(A);
            return parseInt(Jl.toHex(A), 16) * (Q ? -1 : 1)
        }
        toString() {
            return String(this.valueOf())
        }
    }

    function sEQ(A) {
        for (let Q = 0; Q < 8; Q++) A[Q] ^= 255;
        for (let Q = 7; Q > -1; Q--)
            if (A[Q]++, A[Q] !== 0) break
    }
    var zzQ = (A, Q) => {
            A = A.toLowerCase();
            for (let B of Object.keys(Q))
                if (A === B.toLowerCase()) return !0;
            return !1
        },
        CzQ = (A, Q = {}) => {
            let {
                headers: B,
                query: G = {}
            } = tEQ.HttpRequest.clone(A);
            for (let Z of Object.keys(B)) {
                let Y = Z.toLowerCase();
                if (Y.slice(0, 6) === "x-amz-" && !Q.unhoistableHeaders?.has(Y) || Q.hoistableHeaders?.has(Y)) G[Z] = B[Z], delete B[Z]
            }
            return {
                ...A,
                headers: B,
                query: G
            }
        },
        p_1 = (A) => {
            A = tEQ.HttpRequest.clone(A);
            for (let Q of Object.keys(A.headers))
                if (ZzQ.indexOf(Q.toLowerCase()) > -1) delete A.headers[Q];
            return A
        },
        $zQ = ({
            query: A = {}
        }) => {
            let Q = [],
                B = {};
            for (let G of Object.keys(A)) {
                if (G.toLowerCase() === YzQ) continue;
                let Z = MlA.escapeUri(G);
                Q.push(Z);
                let Y = A[G];
                if (typeof Y === "string") B[Z] = `${Z}=${MlA.escapeUri(Y)}`;
                else if (Array.isArray(Y)) B[Z] = Y.slice(0).reduce((J, X) => J.concat([`${Z}=${MlA.escapeUri(X)}`]), []).sort().join("&")
            }
            return Q.sort().map((G) => B[G]).filter((G) => G).join("&")
        },
        Ga4 = (A) => Za4(A).toISOString().replace(/\.\d{3}Z$/, "Z"),
        Za4 = (A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        };
    class s_1 {
        service;
        regionProvider;
        credentialProvider;
        sha256;
        uriEscapePath;
        applyChecksum;
        constructor({
            applyChecksum: A,
            credentials: Q,
            region: B,
            service: G,
            sha256: Z,
            uriEscapePath: Y = !0
        }) {
            this.service = G, this.sha256 = Z, this.uriEscapePath = Y, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = oEQ.normalizeProvider(B), this.credentialProvider = oEQ.normalizeProvider(Q)
        }
        createCanonicalRequest(A, Q, B) {
            let G = Object.keys(Q).sort();
            return `${A.method}
${this.getCanonicalPath(A)}
${$zQ(A)}
${G.map((Z)=>`${Z}:${Q[Z]}`).join(`
`)}

${G.join(";")}
${B}`
        }
        async createStringToSign(A, Q, B, G) {
            let Z = new this.sha256;
            Z.update(YAA.toUint8Array(B));
            let Y = await Z.digest();
            return `${G}
${A}
${Q}
${Jl.toHex(Y)}`
        }
        getCanonicalPath({
            path: A
        }) {
            if (this.uriEscapePath) {
                let Q = [];
                for (let Z of A.split("/")) {
                    if (Z?.length === 0) continue;
                    if (Z === ".") continue;
                    if (Z === "..") Q.pop();
                    else Q.push(Z)
                }
                let B = `${A?.startsWith("/")?"/":""}${Q.join("/")}${Q.length>0&&A?.endsWith("/")?"/":""}`;
                return MlA.escapeUri(B).replace(/%2F/g, "/")
            }
            return A
        }
        validateResolvedCredentials(A) {
            if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw Error("Resolved credential object is not valid")
        }
        formatDate(A) {
            let Q = Ga4(A).replace(/[\-:]/g, "");
            return {
                longDate: Q,
                shortDate: Q.slice(0, 8)
            }
        }
        getCanonicalHeaderList(A) {
            return Object.keys(A).sort().join(";")
        }
    }
    class UzQ extends s_1 {
        headerFormatter = new EzQ;
        constructor({
            applyChecksum: A,
            credentials: Q,
            region: B,
            service: G,
            sha256: Z,
            uriEscapePath: Y = !0
        }) {
            super({
                applyChecksum: A,
                credentials: Q,
                region: B,
                service: G,
                sha256: Z,
                uriEscapePath: Y
            })
        }
        async presign(A, Q = {}) {
            let {
                signingDate: B = new Date,
                expiresIn: G = 3600,
                unsignableHeaders: Z,
                unhoistableHeaders: Y,
                signableHeaders: J,
                hoistableHeaders: X,
                signingRegion: I,
                signingService: W
            } = Q, K = await this.credentialProvider();
            this.validateResolvedCredentials(K);
            let V = I ?? await this.regionProvider(),
                {
                    longDate: H,
                    shortDate: D
                } = this.formatDate(B);
            if (G > DzQ) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
            let F = jlA(D, V, W ?? this.service),
                E = CzQ(p_1(A), {
                    unhoistableHeaders: Y,
                    hoistableHeaders: X
                });
            if (K.sessionToken) E.query[i_1] = K.sessionToken;
            E.query[eEQ] = RlA, E.query[AzQ] = `${K.accessKeyId}/${F}`, E.query[c_1] = H, E.query[BzQ] = G.toString(10);
            let z = d_1(E, Z, J);
            return E.query[QzQ] = this.getCanonicalHeaderList(z), E.query[l_1] = await this.getSignature(H, F, this.getSigningKey(K, V, D, W), this.createCanonicalRequest(E, z, await TlA(A, this.sha256))), E
        }
        async sign(A, Q) {
            if (typeof A === "string") return this.signString(A, Q);
            else if (A.headers && A.payload) return this.signEvent(A, Q);
            else if (A.message) return this.signMessage(A, Q);
            else return this.signRequest(A, Q)
        }
        async signEvent({
            headers: A,
            payload: Q
        }, {
            signingDate: B = new Date,
            priorSignature: G,
            signingRegion: Z,
            signingService: Y
        }) {
            let J = Z ?? await this.regionProvider(),
                {
                    shortDate: X,
                    longDate: I
                } = this.formatDate(B),
                W = jlA(X, J, Y ?? this.service),
                K = await TlA({
                    headers: {},
                    body: Q
                }, this.sha256),
                V = new this.sha256;
            V.update(A);
            let H = Jl.toHex(await V.digest()),
                D = [KzQ, I, W, G, H, K].join(`
`);
            return this.signString(D, {
                signingDate: B,
                signingRegion: J,
                signingService: Y
            })
        }
        async signMessage(A, {
            signingDate: Q = new Date,
            signingRegion: B,
            signingService: G
        }) {
            return this.signEvent({
                headers: this.headerFormatter.format(A.message.headers),
                payload: A.message.body
            }, {
                signingDate: Q,
                signingRegion: B,
                signingService: G,
                priorSignature: A.priorSignature
            }).then((Y) => {
                return {
                    message: A.message,
                    signature: Y
                }
            })
        }
        async signString(A, {
            signingDate: Q = new Date,
            signingRegion: B,
            signingService: G
        } = {}) {
            let Z = await this.credentialProvider();
            this.validateResolvedCredentials(Z);
            let Y = B ?? await this.regionProvider(),
                {
                    shortDate: J
                } = this.formatDate(Q),
                X = new this.sha256(await this.getSigningKey(Z, Y, J, G));
            return X.update(YAA.toUint8Array(A)), Jl.toHex(await X.digest())
        }
        async signRequest(A, {
            signingDate: Q = new Date,
            signableHeaders: B,
            unsignableHeaders: G,
            signingRegion: Z,
            signingService: Y
        } = {}) {
            let J = await this.credentialProvider();
            this.validateResolvedCredentials(J);
            let X = Z ?? await this.regionProvider(),
                I = p_1(A),
                {
                    longDate: W,
                    shortDate: K
                } = this.formatDate(Q),
                V = jlA(K, X, Y ?? this.service);
            if (I.headers[a_1] = W, J.sessionToken) I.headers[JzQ] = J.sessionToken;
            let H = await TlA(I, this.sha256);
            if (!zzQ(PlA, I.headers) && this.applyChecksum) I.headers[PlA] = H;
            let D = d_1(I, G, B),
                F = await this.getSignature(W, V, this.getSigningKey(J, X, K, Y), this.createCanonicalRequest(I, D, H));
            return I.headers[n_1] = `${RlA} Credential=${J.accessKeyId}/${V}, SignedHeaders=${this.getCanonicalHeaderList(D)}, Signature=${F}`, I
        }
        async getSignature(A, Q, B, G) {
            let Z = await this.createStringToSign(A, Q, G, RlA),
                Y = new this.sha256(await B);
            return Y.update(YAA.toUint8Array(Z)), Jl.toHex(await Y.digest())
        }
        getSigningKey(A, Q, B, G) {
            return FzQ(this.sha256, A, B, Q, G || this.service)
        }
    }
    var Ya4 = {
        SignatureV4a: null
    };
    Ja4.ALGORITHM_IDENTIFIER = RlA;
    Ja4.ALGORITHM_IDENTIFIER_V4A = Aa4;
    Ja4.ALGORITHM_QUERY_PARAM = eEQ;
    Ja4.ALWAYS_UNSIGNABLE_HEADERS = XzQ;
    Ja4.AMZ_DATE_HEADER = a_1;
    Ja4.AMZ_DATE_QUERY_PARAM = c_1;
    Ja4.AUTH_HEADER = n_1;
    Ja4.CREDENTIAL_QUERY_PARAM = AzQ;
    Ja4.DATE_HEADER = GzQ;
    Ja4.EVENT_ALGORITHM_IDENTIFIER = KzQ;
    Ja4.EXPIRES_QUERY_PARAM = BzQ;
    Ja4.GENERATED_HEADERS = ZzQ;
    Ja4.HOST_HEADER = tn4;
    Ja4.KEY_TYPE_IDENTIFIER = o_1;
    Ja4.MAX_CACHE_SIZE = HzQ;
    Ja4.MAX_PRESIGNED_TTL = DzQ;
    Ja4.PROXY_HEADER_PATTERN = IzQ;
    Ja4.REGION_SET_PARAM = sn4;
    Ja4.SEC_HEADER_PATTERN = WzQ;
    Ja4.SHA256_HEADER = PlA;
    Ja4.SIGNATURE_HEADER = YzQ;
    Ja4.SIGNATURE_QUERY_PARAM = l_1;
    Ja4.SIGNED_HEADERS_QUERY_PARAM = QzQ;
    Ja4.SignatureV4 = UzQ;
    Ja4.SignatureV4Base = s_1;
    Ja4.TOKEN_HEADER = JzQ;
    Ja4.TOKEN_QUERY_PARAM = i_1;
    Ja4.UNSIGNABLE_PATTERNS = en4;
    Ja4.UNSIGNED_PAYLOAD = VzQ;
    Ja4.clearCredentialCache = Qa4;
    Ja4.createScope = jlA;
    Ja4.getCanonicalHeaders = d_1;
    Ja4.getCanonicalQuery = $zQ;
    Ja4.getPayloadHash = TlA;
    Ja4.getSigningKey = FzQ;
    Ja4.hasHeader = zzQ;
    Ja4.moveHeadersToQuery = CzQ;
    Ja4.prepareRequest = p_1;
    Ja4.signatureV4aContainer = Ya4
});
