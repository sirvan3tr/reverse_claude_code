var Os1 = U((rTB) => {
    Object.defineProperty(rTB, "__esModule", {
        value: !0
    });
    rTB.JWTAccess = void 0;
    var hE3 = Us1(),
        gE3 = Ln(),
        oTB = {
            alg: "RS256",
            typ: "JWT"
        };
    class Ls1 {
        constructor(A, Q, B, G) {
            this.cache = new gE3.LRUCache({
                capacity: 500,
                maxAge: 3600000
            }), this.email = A, this.key = Q, this.keyId = B, this.eagerRefreshThresholdMillis = G !== null && G !== void 0 ? G : 300000
        }
        getCachedKey(A, Q) {
            let B = A;
            if (Q && Array.isArray(Q) && Q.length) B = A ? `${A}_${Q.join("_")}` : `${Q.join("_")}`;
            else if (typeof Q === "string") B = A ? `${A}_${Q}` : Q;
            if (!B) throw Error("Scopes or url must be provided");
            return B
        }
        getRequestHeaders(A, Q, B) {
            let G = this.getCachedKey(A, B),
                Z = this.cache.get(G),
                Y = Date.now();
            if (Z && Z.expiration - Y > this.eagerRefreshThresholdMillis) return Z.headers;
            let J = Math.floor(Date.now() / 1000),
                X = Ls1.getExpirationTime(J),
                I;
            if (Array.isArray(B)) B = B.join(" ");
            if (B) I = {
                iss: this.email,
                sub: this.email,
                scope: B,
                exp: X,
                iat: J
            };
            else I = {
                iss: this.email,
                sub: this.email,
                aud: A,
                exp: X,
                iat: J
            };
            if (Q) {
                for (let D in I)
                    if (Q[D]) throw Error(`The '${D}' property is not allowed when passing additionalClaims. This claim is included in the JWT by default.`)
            }
            let W = this.keyId ? {
                    ...oTB,
                    kid: this.keyId
                } : oTB,
                K = Object.assign(I, Q),
                H = {
                    Authorization: `Bearer ${hE3.sign({header:W,payload:K,secret:this.key})}`
                };
            return this.cache.set(G, {
                expiration: X * 1000,
                headers: H
            }), H
        }
        static getExpirationTime(A) {
            return A + 3600
        }
        fromJSON(A) {
            if (!A) throw Error("Must pass in a JSON object containing the service account auth settings.");
            if (!A.client_email) throw Error("The incoming JSON object does not contain a client_email field");
            if (!A.private_key) throw Error("The incoming JSON object does not contain a private_key field");
            this.email = A.client_email, this.key = A.private_key, this.keyId = A.private_key_id, this.projectId = A.project_id
        }
        fromStream(A, Q) {
            if (Q) this.fromStreamAsync(A).then(() => Q(), Q);
            else return this.fromStreamAsync(A)
        }
        fromStreamAsync(A) {
            return new Promise((Q, B) => {
                if (!A) B(Error("Must pass in a stream containing the service account auth settings."));
                let G = "";
                A.setEncoding("utf8").on("data", (Z) => G += Z).on("error", B).on("end", () => {
                    try {
                        let Z = JSON.parse(G);
                        this.fromJSON(Z), Q()
                    } catch (Z) {
                        B(Z)
                    }
                })
            })
        }
    }
    rTB.JWTAccess = Ls1
});
