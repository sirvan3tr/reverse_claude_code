var _m1 = U((aR8) => {
    var trA = KK();

    function NrQ(A) {
        return Promise.all(Object.keys(A).reduce((Q, B) => {
            let G = A[B];
            if (typeof G === "string") Q.push([B, G]);
            else Q.push(G().then((Z) => [B, Z]));
            return Q
        }, [])).then((Q) => Q.reduce((B, [G, Z]) => {
            return B[G] = Z, B
        }, {}))
    }

    function LrQ(A) {
        return async (Q) => {
            A.logger?.debug("@aws-sdk/credential-provider-cognito-identity - fromCognitoIdentity");
            let {
                GetCredentialsForIdentityCommand: B,
                CognitoIdentityClient: G
            } = await Promise.resolve().then(function() {
                return Mm1()
            }), Z = (W) => A.clientConfig?.[W] ?? A.parentClientConfig?.[W] ?? Q?.callerClientConfig?.[W], {
                Credentials: {
                    AccessKeyId: Y = mR8(A.logger),
                    Expiration: J,
                    SecretKey: X = pR8(A.logger),
                    SessionToken: I
                } = dR8(A.logger)
            } = await (A.client ?? new G(Object.assign({}, A.clientConfig ?? {}, {
                region: Z("region"),
                profile: Z("profile"),
                userAgentAppId: Z("userAgentAppId")
            }))).send(new B({
                CustomRoleArn: A.customRoleArn,
                IdentityId: A.identityId,
                Logins: A.logins ? await NrQ(A.logins) : void 0
            }));
            return {
                identityId: A.identityId,
                accessKeyId: Y,
                secretAccessKey: X,
                sessionToken: I,
                expiration: J
            }
        }
    }

    function mR8(A) {
        throw new trA.CredentialsProviderError("Response from Amazon Cognito contained no access key ID", {
            logger: A
        })
    }

    function dR8(A) {
        throw new trA.CredentialsProviderError("Response from Amazon Cognito contained no credentials", {
            logger: A
        })
    }

    function pR8(A) {
        throw new trA.CredentialsProviderError("Response from Amazon Cognito contained no secret key", {
            logger: A
        })
    }
    var Rm1 = "IdentityIds";
    class OrQ {
        dbName;
        constructor(A = "aws:cognito-identity-ids") {
            this.dbName = A
        }
        getItem(A) {
            return this.withObjectStore("readonly", (Q) => {
                let B = Q.get(A);
                return new Promise((G) => {
                    B.onerror = () => G(null), B.onsuccess = () => G(B.result ? B.result.value : null)
                })
            }).catch(() => null)
        }
        removeItem(A) {
            return this.withObjectStore("readwrite", (Q) => {
                let B = Q.delete(A);
                return new Promise((G, Z) => {
                    B.onerror = () => Z(B.error), B.onsuccess = () => G()
                })
            })
        }
        setItem(A, Q) {
            return this.withObjectStore("readwrite", (B) => {
                let G = B.put({
                    id: A,
                    value: Q
                });
                return new Promise((Z, Y) => {
                    G.onerror = () => Y(G.error), G.onsuccess = () => Z()
                })
            })
        }
        getDb() {
            let A = self.indexedDB.open(this.dbName, 1);
            return new Promise((Q, B) => {
                A.onsuccess = () => {
                    Q(A.result)
                }, A.onerror = () => {
                    B(A.error)
                }, A.onblocked = () => {
                    B(Error("Unable to access DB"))
                }, A.onupgradeneeded = () => {
                    let G = A.result;
                    G.onerror = () => {
                        B(Error("Failed to create object store"))
                    }, G.createObjectStore(Rm1, {
                        keyPath: "id"
                    })
                }
            })
        }
        withObjectStore(A, Q) {
            return this.getDb().then((B) => {
                let G = B.transaction(Rm1, A);
                return G.oncomplete = () => B.close(), new Promise((Z, Y) => {
                    G.onerror = () => Y(G.error), Z(Q(G.objectStore(Rm1)))
                }).catch((Z) => {
                    throw B.close(), Z
                })
            })
        }
    }
    class MrQ {
        store;
        constructor(A = {}) {
            this.store = A
        }
        getItem(A) {
            if (A in this.store) return this.store[A];
            return null
        }
        removeItem(A) {
            delete this.store[A]
        }
        setItem(A, Q) {
            this.store[A] = Q
        }
    }
    var cR8 = new MrQ;

    function lR8() {
        if (typeof self === "object" && self.indexedDB) return new OrQ;
        if (typeof window === "object" && window.localStorage) return window.localStorage;
        return cR8
    }

    function iR8({
        accountId: A,
        cache: Q = lR8(),
        client: B,
        clientConfig: G,
        customRoleArn: Z,
        identityPoolId: Y,
        logins: J,
        userIdentifier: X = !J || Object.keys(J).length === 0 ? "ANONYMOUS" : void 0,
        logger: I,
        parentClientConfig: W
    }) {
        I?.debug("@aws-sdk/credential-provider-cognito-identity - fromCognitoIdentity");
        let K = X ? `aws:cognito-identity-credentials:${Y}:${X}` : void 0,
            V = async (H) => {
                let {
                    GetIdCommand: D,
                    CognitoIdentityClient: F
                } = await Promise.resolve().then(function() {
                    return Mm1()
                }), E = (L) => G?.[L] ?? W?.[L] ?? H?.callerClientConfig?.[L], z = B ?? new F(Object.assign({}, G ?? {}, {
                    region: E("region"),
                    profile: E("profile"),
                    userAgentAppId: E("userAgentAppId")
                })), $ = K && await Q.getItem(K);
                if (!$) {
                    let {
                        IdentityId: L = nR8(I)
                    } = await z.send(new D({
                        AccountId: A,
                        IdentityPoolId: Y,
                        Logins: J ? await NrQ(J) : void 0
                    }));
                    if ($ = L, K) Promise.resolve(Q.setItem(K, $)).catch(() => {})
                }
                return V = LrQ({
                    client: z,
                    customRoleArn: Z,
                    logins: J,
                    identityId: $
                }), V(H)
            };
        return (H) => V(H).catch(async (D) => {
            if (K) Promise.resolve(Q.removeItem(K)).catch(() => {});
            throw D
        })
    }

    function nR8(A) {
        throw new trA.CredentialsProviderError("Response from Amazon Cognito contained no identity ID", {
            logger: A
        })
    }
    aR8.fromCognitoIdentity = LrQ;
    aR8.fromCognitoIdentityPool = iR8
});
