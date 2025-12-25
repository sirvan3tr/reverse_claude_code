function gJ9() {
    let {
        updateWizardData: A,
        goBack: Q,
        goToStep: B,
        wizardData: G
    } = qJ(), [Z, Y] = mW.useState(G.generationPrompt || ""), [J, X] = mW.useState(!1), [I, W] = mW.useState(null), [K, V] = mW.useState(Z.length), H = Xs(), D = mW.useRef(null);
    x1((z, $) => {
        if ($.escape) {
            if (J && D.current) D.current.abort(), D.current = null, X(!1), W("Generation cancelled");
            else if (!J) A({
                generationPrompt: "",
                agentType: "",
                systemPrompt: "",
                whenToUse: "",
                generatedAgent: void 0,
                wasGenerated: !1
            }), Y(""), W(null), Q()
        }
    });
    let F = async () => {
        let z = Z.trim();
        if (!z) {
            W("Please describe what the agent should do");
            return
        }
        W(null), X(!0), A({
            generationPrompt: z,
            isGenerating: !0
        });
        let $ = r9();
        D.current = $;
        try {
            let L = await fJ9(z, H, [], $.signal);
            A({
                agentType: L.identifier,
                whenToUse: L.whenToUse,
                systemPrompt: L.systemPrompt,
                generatedAgent: L,
                isGenerating: !1,
                wasGenerated: !0
            }), B(6)
        } catch (L) {
            if (L instanceof Error && !L.message.includes("No assistant message found")) W(L.message || "Failed to generate agent");
            A({
                isGenerating: !1
            })
        } finally {
            X(!1), D.current = null
        }
    }, E = "Describe what this agent should do and when it should be used (be comprehensive for best results)";
    if (J) return mW.default.createElement(bI, {
        subtitle: E,
        footerText: mW.default.createElement(M0, {
            shortcut: "Esc",
            action: "cancel"
        })
    }, mW.default.createElement(T, {
        marginTop: 1,
        flexDirection: "row",
        alignItems: "center"
    }, mW.default.createElement(b9, null), mW.default.createElement(C, {
        color: "suggestion"
    }, " Generating agent from description...")));
    return mW.default.createElement(bI, {
        subtitle: E,
        footerText: mW.default.createElement(uB, null, mW.default.createElement(M0, {
            shortcut: "Enter",
            action: "submit"
        }), mW.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, mW.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, I && mW.default.createElement(T, {
        marginBottom: 1
    }, mW.default.createElement(C, {
        color: "error"
    }, I)), mW.default.createElement(C6, {
        value: Z,
        onChange: Y,
        onSubmit: F,
        placeholder: "e.g., Help me write unit tests for my code...",
        columns: 80,
        cursorOffset: K,
        onChangeCursorOffset: V,
        focus: !0,
        showCursor: !0
    })))
}
