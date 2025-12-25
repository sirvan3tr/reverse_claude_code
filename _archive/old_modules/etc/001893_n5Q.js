var n5Q = U((i5Q) => {
    Object.defineProperty(i5Q, "__esModule", {
        value: !0
    });
    var vL1 = G6(),
        l5Q = CQ(),
        vC4 = zU(),
        kC4 = pc();

    function bC4(A) {
        return !!A && !!A.$use
    }
    class KpA {
        static __initStatic() {
            this.id = "Prisma"
        }
        constructor(A = {}) {
            if (this.name = KpA.id, bC4(A.client) && !A.client._sentryInstrumented) {
                l5Q.addNonEnumerableProperty(A.client, "_sentryInstrumented", !0);
                let Q = {};
                try {
                    let B = A.client._engineConfig;
                    if (B) {
                        let {
                            activeProvider: G,
                            clientVersion: Z
                        } = B;
                        if (G) Q["db.system"] = G;
                        if (Z) Q["db.prisma.version"] = Z
                    }
                } catch (B) {}
                A.client.$use((B, G) => {
                    if (kC4.shouldDisableAutoInstrumentation(vL1.getCurrentHub)) return G(B);
                    let {
                        action: Z,
                        model: Y
                    } = B;
                    return vL1.startSpan({
                        name: Y ? `${Y} ${Z}` : Z,
                        onlyIfParent: !0,
                        op: "db.prisma",
                        attributes: {
                            [vL1.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.prisma"
                        },
                        data: {
                            ...Q,
                            "db.operation": Z
                        }
                    }, () => G(B))
                })
            } else vC4.DEBUG_BUILD && l5Q.logger.warn("Unsupported Prisma client provided to PrismaIntegration. Provided client:", A.client)
        }
        setupOnce() {}
    }
    KpA.__initStatic();
    i5Q.Prisma = KpA
});
