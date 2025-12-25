var iG1 = U((tD2) => {
    Object.defineProperty(tD2, "__esModule", {
        value: !0
    });
    tD2.CallCredentials = void 0;
    var aX0 = JD();

    function Jz5(A) {
        return "getRequestHeaders" in A && typeof A.getRequestHeaders === "function"
    }
    class KVA {
        static createFromMetadataGenerator(A) {
            return new oX0(A)
        }
        static createFromGoogleCredential(A) {
            return KVA.createFromMetadataGenerator((Q, B) => {
                let G;
                if (Jz5(A)) G = A.getRequestHeaders(Q.service_url);
                else G = new Promise((Z, Y) => {
                    A.getRequestMetadata(Q.service_url, (J, X) => {
                        if (J) {
                            Y(J);
                            return
                        }
                        if (!X) {
                            Y(Error("Headers not set by metadata plugin"));
                            return
                        }
                        Z(X)
                    })
                });
                G.then((Z) => {
                    let Y = new aX0.Metadata;
                    for (let J of Object.keys(Z)) Y.add(J, Z[J]);
                    B(null, Y)
                }, (Z) => {
                    B(Z)
                })
            })
        }
        static createEmpty() {
            return new rX0
        }
    }
    tD2.CallCredentials = KVA;
    class lG1 extends KVA {
        constructor(A) {
            super();
            this.creds = A
        }
        async generateMetadata(A) {
            let Q = new aX0.Metadata,
                B = await Promise.all(this.creds.map((G) => G.generateMetadata(A)));
            for (let G of B) Q.merge(G);
            return Q
        }
        compose(A) {
            return new lG1(this.creds.concat([A]))
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof lG1) return this.creds.every((Q, B) => Q._equals(A.creds[B]));
            else return !1
        }
    }
    class oX0 extends KVA {
        constructor(A) {
            super();
            this.metadataGenerator = A
        }
        generateMetadata(A) {
            return new Promise((Q, B) => {
                this.metadataGenerator(A, (G, Z) => {
                    if (Z !== void 0) Q(Z);
                    else B(G)
                })
            })
        }
        compose(A) {
            return new lG1([this, A])
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof oX0) return this.metadataGenerator === A.metadataGenerator;
            else return !1
        }
    }
    class rX0 extends KVA {
        generateMetadata(A) {
            return Promise.resolve(new aX0.Metadata)
        }
        compose(A) {
            return A
        }
        _equals(A) {
            return A instanceof rX0
        }
    }
});
