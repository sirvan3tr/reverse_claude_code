var xY9 = O(() => {
    bA();
    sC();
    rr();
    PX();
    ObA();
    hX = l(JA(), 1);
    WG7 = {
        type: "local-jsx",
        name: "plan",
        description: "View or open the current session plan",
        argumentHint: "[open]",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, {
            options: {
                isNonInteractiveSession: Q
            }
        }, B) {
            let G = Jz(),
                Z = rC();
            if (!G) return A("No plan found for current session"), null;
            if (B.trim().split(/\s+/)[0] === "open") try {
                return await or(Z), A(`Opened plan in editor: ${Z}`), null
            } catch (W) {
                return A(`Failed to open plan in editor: ${W}`), null
            }
            let J = Md(),
                X = J ? oH(J) : void 0,
                I = hX.createElement(IG7, {
                    planContent: G,
                    planPath: Z,
                    editorName: X
                });
            if (Q) {
                let W = await eDA(I);
                return A(W), null
            }
            return hX.createElement(AFA, {
                onComplete: A
            }, I)
        },
        userFacingName() {
            return "plan"
        }
    }, SY9 = WG7
});

