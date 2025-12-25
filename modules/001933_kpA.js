var kpA = U((oZQ) => {
    Object.defineProperty(oZQ, "__esModule", {
        value: !0
    });
    var cZQ = LA("fs"),
        lZQ = LA("path"),
        iZQ = G6(),
        KO1, nZQ = "Modules";

    function QO4() {
        try {
            return LA.cache ? Object.keys(LA.cache) : []
        } catch (A) {
            return []
        }
    }

    function BO4() {
        let A = LA.main && LA.main.paths || [],
            Q = QO4(),
            B = {},
            G = {};
        return Q.forEach((Z) => {
            let Y = Z,
                J = () => {
                    let X = Y;
                    if (Y = lZQ.dirname(X), !Y || X === Y || G[X]) return;
                    if (A.indexOf(Y) < 0) return J();
                    let I = lZQ.join(X, "package.json");
                    if (G[X] = !0, !cZQ.existsSync(I)) return J();
                    try {
                        let W = JSON.parse(cZQ.readFileSync(I, "utf8"));
                        B[W.name] = W.version
                    } catch (W) {}
                };
            J()
        }), B
    }

    function GO4() {
        if (!KO1) KO1 = BO4();
        return KO1
    }
    var ZO4 = () => {
            return {
                name: nZQ,
                setupOnce() {},
                processEvent(A) {
                    return A.modules = {
                        ...A.modules,
                        ...GO4()
                    }, A
                }
            }
        },
        aZQ = iZQ.defineIntegration(ZO4),
        YO4 = iZQ.convertIntegrationFnToClass(nZQ, aZQ);
    oZQ.Modules = YO4;
    oZQ.modulesIntegration = aZQ
});
