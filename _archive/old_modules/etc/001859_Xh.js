var Xh = U((N8Q) => {
    Object.defineProperty(N8Q, "__esModule", {
        value: !0
    });
    var ndA = CQ(),
        IL1 = XK(),
        YV4 = KCA(),
        JV4 = vO(),
        XV4 = cx(),
        WL1 = [];

    function IV4(A) {
        let Q = {};
        return A.forEach((B) => {
            let {
                name: G
            } = B, Z = Q[G];
            if (Z && !Z.isDefaultInstance && B.isDefaultInstance) return;
            Q[G] = B
        }), Object.keys(Q).map((B) => Q[B])
    }

    function WV4(A) {
        let Q = A.defaultIntegrations || [],
            B = A.integrations;
        Q.forEach((J) => {
            J.isDefaultInstance = !0
        });
        let G;
        if (Array.isArray(B)) G = [...Q, ...B];
        else if (typeof B === "function") G = ndA.arrayify(B(Q));
        else G = Q;
        let Z = IV4(G),
            Y = DV4(Z, (J) => J.name === "Debug");
        if (Y !== -1) {
            let [J] = Z.splice(Y, 1);
            Z.push(J)
        }
        return Z
    }

    function KV4(A, Q) {
        let B = {};
        return Q.forEach((G) => {
            if (G) q8Q(A, G, B)
        }), B
    }

    function VV4(A, Q) {
        for (let B of Q)
            if (B && B.afterAllSetup) B.afterAllSetup(A)
    }

    function q8Q(A, Q, B) {
        if (B[Q.name]) {
            IL1.DEBUG_BUILD && ndA.logger.log(`Integration skipped because it was already installed: ${Q.name}`);
            return
        }
        if (B[Q.name] = Q, WL1.indexOf(Q.name) === -1) Q.setupOnce(YV4.addGlobalEventProcessor, XV4.getCurrentHub), WL1.push(Q.name);
        if (Q.setup && typeof Q.setup === "function") Q.setup(A);
        if (A.on && typeof Q.preprocessEvent === "function") {
            let G = Q.preprocessEvent.bind(Q);
            A.on("preprocessEvent", (Z, Y) => G(Z, Y, A))
        }
        if (A.addEventProcessor && typeof Q.processEvent === "function") {
            let G = Q.processEvent.bind(Q),
                Z = Object.assign((Y, J) => G(Y, J, A), {
                    id: Q.name
                });
            A.addEventProcessor(Z)
        }
        IL1.DEBUG_BUILD && ndA.logger.log(`Integration installed: ${Q.name}`)
    }

    function HV4(A) {
        let Q = JV4.getClient();
        if (!Q || !Q.addIntegration) {
            IL1.DEBUG_BUILD && ndA.logger.warn(`Cannot add integration "${A.name}" because no SDK Client is available.`);
            return
        }
        Q.addIntegration(A)
    }

    function DV4(A, Q) {
        for (let B = 0; B < A.length; B++)
            if (Q(A[B]) === !0) return B;
        return -1
    }

    function FV4(A, Q) {
        return Object.assign(function(...G) {
            return Q(...G)
        }, {
            id: A
        })
    }

    function EV4(A) {
        return A
    }
    N8Q.addIntegration = HV4;
    N8Q.afterSetupIntegrations = VV4;
    N8Q.convertIntegrationFnToClass = FV4;
    N8Q.defineIntegration = EV4;
    N8Q.getIntegrationsToSetup = WV4;
    N8Q.installedIntegrations = WL1;
    N8Q.setupIntegration = q8Q;
    N8Q.setupIntegrations = KV4
});
