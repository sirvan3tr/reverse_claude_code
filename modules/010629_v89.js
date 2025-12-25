function v89({
    abortSignal: A,
    messages: Q,
    initialDescription: B,
    onDone: G
}) {
    let [Z, Y] = q_.useState("userInput"), [J, X] = q_.useState(0), [I, W] = q_.useState(B ?? ""), [K, V] = q_.useState(null), [H, D] = q_.useState(null), [F, E] = q_.useState({
        isGit: !1,
        gitState: null
    }), [z, $] = q_.useState(null), L = KB().columns - 4;
    q_.useEffect(() => {
        async function R() {
            let j = await gN(),
                P = null;
            if (j) P = await cn1();
            E({
                isGit: j,
                gitState: P
            })
        }
        R()
    }, []);
    let N = xQ(),
        M = q_.useCallback(async () => {
            Y("submitting"), D(null), V(null);
            let R = x89(),
                P = Pr(Q)?.requestId ?? null,
                b = A47(Q),
                S = await Q47(b),
                u = {
                    latestAssistantMessageId: P,
                    message_count: Q.length,
                    datetime: new Date().toISOString(),
                    description: I,
                    platform: DQ.platform,
                    gitRepo: F.isGit,
                    terminal: DQ.terminal,
                    version: {
                        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                        PACKAGE_URL: "@anthropic-ai/claude-code",
                        README_URL: "https://code.claude.com/docs/en/overview",
                        VERSION: "2.0.76",
                        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                        BUILD_TIME: "2025-12-22T23:56:12Z"
                    }.VERSION,
                    transcript: GJ(Q),
                    errors: R,
                    lastApiRequest: phA(),
                    ...Object.keys(S).length > 0 && {
                        subagentTranscripts: S
                    }
                },
                [g, s] = await Promise.all([Z47(u), G47(I, A)]);
            if ($(s), g.success) {
                if (g.feedbackId) V(g.feedbackId), n("tengu_bug_report_submitted", {
                    feedback_id: g.feedbackId,
                    last_assistant_message_id: P
                });
                Y("done")
            } else {
                if (g.isZdrOrg) D("Feedback collection is not available for organizations with custom data retention policies.");
                else D("Could not submit feedback. Please try again later.");
                Y("done")
            }
        }, [I, F.isGit, Q]);
    return x1((R, j) => {
        if (Z === "done") {
            if (j.return && z) {
                let P = B47(K ?? "", z, I, x89());
                F5(P)
            }
            if (H) G("Error submitting feedback / bug report", {
                display: "system"
            });
            else G("Feedback / bug report submitted", {
                display: "system"
            });
            return
        }
        if (H) {
            G("Error submitting feedback / bug report", {
                display: "system"
            });
            return
        }
        if (j.escape) {
            G("Feedback / bug report cancelled", {
                display: "system"
            });
            return
        }
        if (Z === "consent" && (j.return || R === " ")) M()
    }), OB.createElement(OB.Fragment, null, OB.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "permission",
        paddingX: 1,
        paddingBottom: 1,
        gap: 1
    }, OB.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Submit Feedback / Bug Report"), Z === "userInput" && OB.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, OB.createElement(C, null, "Describe the issue below:"), OB.createElement(C6, {
        value: I,
        onChange: W,
        columns: L,
        onSubmit: () => Y("consent"),
        onExitMessage: () => G("Feedback cancelled", {
            display: "system"
        }),
        cursorOffset: J,
        onChangeCursorOffset: X
    }), H && OB.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, OB.createElement(C, {
        color: "error"
    }, H), OB.createElement(C, {
        dimColor: !0
    }, "Press any key to close"))), Z === "consent" && OB.createElement(T, {
        flexDirection: "column"
    }, OB.createElement(C, null, "This report will include:"), OB.createElement(T, {
        marginLeft: 2,
        flexDirection: "column"
    }, OB.createElement(C, null, "- Your feedback / bug description:", " ", OB.createElement(C, {
        dimColor: !0
    }, I)), OB.createElement(C, null, "- Environment info:", " ", OB.createElement(C, {
        dimColor: !0
    }, DQ.platform, ", ", DQ.terminal, ", v", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.VERSION)), F.gitState && OB.createElement(C, null, "- Git repo metadata:", " ", OB.createElement(C, {
        dimColor: !0
    }, F.gitState.branchName, F.gitState.commitHash ? `, ${F.gitState.commitHash.slice(0,7)}` : "", F.gitState.remoteUrl ? ` @ ${F.gitState.remoteUrl}` : "", !F.gitState.isHeadOnRemote && ", not synced", !F.gitState.isClean && ", has local changes")), OB.createElement(C, null, "- Current session transcript")), OB.createElement(T, {
        marginTop: 1
    }, OB.createElement(C, {
        wrap: "wrap",
        dimColor: !0
    }, "We will use your feedback to debug related issues or to improve", " ", "Claude Code's functionality (eg. to reduce the risk of bugs occurring in the future).")), OB.createElement(T, {
        marginTop: 1
    }, OB.createElement(C, null, "Press ", OB.createElement(C, {
        bold: !0
    }, "Enter"), " to confirm and submit."))), Z === "submitting" && OB.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, OB.createElement(C, null, "Submitting report…")), Z === "done" && OB.createElement(T, {
        flexDirection: "column"
    }, H ? OB.createElement(C, {
        color: "error"
    }, H) : OB.createElement(C, {
        color: "success"
    }, "Thank you for your report!"), K && OB.createElement(C, {
        dimColor: !0
    }, "Feedback ID: ", K), OB.createElement(T, {
        marginTop: 1
    }, OB.createElement(C, null, "Press "), OB.createElement(C, {
        bold: !0
    }, "Enter "), OB.createElement(C, null, "to open your browser and draft a GitHub issue, or any other key to close.")))), OB.createElement(T, {
        marginLeft: 1
    }, OB.createElement(C, {
        dimColor: !0
    }, N.pending ? OB.createElement(OB.Fragment, null, "Press ", N.keyName, " again to exit") : Z === "userInput" ? OB.createElement(OB.Fragment, null, "Enter to continue · Esc to cancel") : Z === "consent" ? OB.createElement(OB.Fragment, null, "Enter to submit · Esc to cancel") : null)))
}

