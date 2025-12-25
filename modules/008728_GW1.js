var GW1 = O(() => {
    o2();
    bA();
    k4();
    rP();
    bN();
    bX = l(JA(), 1), Pa5 = m.object({
        label: m.string().describe("The display text for this option that the user will see and select. Should be concise (1-5 words) and clearly describe the choice."),
        description: m.string().describe("Explanation of what this option means or what will happen if chosen. Useful for providing context about trade-offs or implications.")
    }), hd2 = m.object({
        question: m.string().describe('The complete question to ask the user. Should be clear, specific, and end with a question mark. Example: "Which library should we use for date formatting?" If multiSelect is true, phrase it accordingly, e.g. "Which features do you want to enable?"'),
        header: m.string().describe(`Very short label displayed as a chip/tag (max ${mg2} chars). Examples: "Auth method", "Library", "Approach".`),
        options: m.array(Pa5).min(2).max(4).describe("The available choices for this question. Must have 2-4 options. Each option should be a distinct, mutually exclusive choice (unless multiSelect is enabled). There should be no 'Other' option, that will be provided automatically."),
        multiSelect: m.boolean().describe("Set to true to allow the user to select multiple options instead of just one. Use when choices are not mutually exclusive.")
    }), hC0 = m.strictObject({
        questions: m.array(hd2).min(1).max(4).describe("Questions to ask the user (1-4 questions)"),
        answers: m.record(m.string(), m.string()).optional().describe("User answers collected by the permission component")
    }).refine((A) => {
        let Q = A.questions.map((B) => B.question);
        if (Q.length !== new Set(Q).size) return !1;
        for (let B of A.questions) {
            let G = B.options.map((Z) => Z.label);
            if (G.length !== new Set(G).size) return !1
        }
        return !0
    }, {
        message: "Question texts must be unique, option labels must be unique within each question"
    }), yrZ = m.object({
        questions: m.array(hd2).describe("The questions that were asked"),
        answers: m.record(m.string(), m.string()).describe("The answers provided by the user (question text -> answer string; multi-select answers are comma-separated)")
    });
    BW1 = {
        name: PI,
        async description() {
            return dg2
        },
        async prompt() {
            return pg2
        },
        inputSchema: hC0,
        userFacingName() {
            return ""
        },
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        requiresUserInteraction() {
            return !0
        },
        async checkPermissions(A) {
            return {
                behavior: "ask",
                message: "Answer questions?",
                updatedInput: A
            }
        },
        renderToolUseMessage() {
            return null
        },
        renderToolUseProgressMessage() {
            return null
        },
        renderToolResultMessage({
            answers: A
        }, Q) {
            return bX.createElement(Sa5, {
                answers: A
            })
        },
        renderToolUseRejectedMessage() {
            return bX.createElement(T, {
                flexDirection: "row",
                marginTop: 1
            }, bX.createElement(C, {
                color: pM("default")
            }, yX, " "), bX.createElement(C, null, "User declined to answer questions"))
        },
        renderToolUseErrorMessage() {
            return null
        },
        async call({
            questions: A,
            answers: Q = {}
        }, B) {
            return {
                data: {
                    questions: A,
                    answers: Q
                }
            }
        },
        mapToolResultToToolResultBlockParam({
            answers: A
        }, Q) {
            return {
                type: "tool_result",
                content: `User has answered your questions: ${Object.entries(A).map(([G,Z])=>`"${G}"="${Z}"`).join(", ")}. You can now continue with the user's answers in mind.`,
                tool_use_id: Q
            }
        }
    }
});

