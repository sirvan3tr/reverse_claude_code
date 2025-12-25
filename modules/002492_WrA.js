var WrA = O(() => {
    e2();
    V2();
    AB();
    c1();
    Bi();
    EZA = l(jSQ(), 1), klQ = l(LaA(), 1), wg1 = l(bG(), 1), qg1 = l(QN(), 1), blQ = W0(async function() {
        let A = await flQ(),
            Q = [],
            B;
        try {
            do {
                let G = new EZA.ListInferenceProfilesCommand({
                        ...B && {
                            nextToken: B
                        },
                        typeEquals: "SYSTEM_DEFINED"
                    }),
                    Z = await A.send(G);
                if (Z.inferenceProfileSummaries) Q.push(...Z.inferenceProfileSummaries);
                B = Z.nextToken
            } while (B);
            return Q.filter((G) => G.inferenceProfileId?.includes("anthropic")).map((G) => G.inferenceProfileId).filter(Boolean)
        } catch (G) {
            throw t(G), G
        }
    });
    IrA = W0(async function(A) {
        try {
            let Q = await flQ(),
                B = new EZA.GetInferenceProfileCommand({
                    inferenceProfileIdentifier: A
                }),
                G = await Q.send(B);
            if (!G.models || G.models.length === 0) return null;
            let Z = G.models[0];
            if (!Z?.modelArn) return null;
            let Y = Z.modelArn.lastIndexOf("/");
            return Y >= 0 ? Z.modelArn.substring(Y + 1) : Z.modelArn
        } catch (Q) {
            return t(Q), null
        }
    })
});

