var Pr2 = O(() => {
    bA();
    zz();
    j2();
    K2();
    V2();
    WK();
    J9();
    gU0();
    PX();
    a30();
    wY();
    mU0();
    FQ();
    NB = l(JA(), 1), Z17 = {
        id: "large-memory-files",
        type: "warning",
        isActive: () => {
            return g2A().length > 0
        },
        render: () => {
            let A = g2A();
            return NB.createElement(NB.Fragment, null, A.map((Q) => {
                let B = Q.path.startsWith(t1()) ? G17(t1(), Q.path) : Q.path;
                return NB.createElement(T, {
                    key: Q.path,
                    flexDirection: "row"
                }, NB.createElement(C, {
                    color: "warning"
                }, G1.warning), NB.createElement(C, {
                    color: "warning"
                }, "Large ", NB.createElement(C, {
                    bold: !0
                }, B), " will impact performance (", L3(Q.content.length), " chars >", " ", L3(km), ")", NB.createElement(C, {
                    dimColor: !0
                }, " • /memory to edit")))
            }))
        }
    }, Y17 = {
        id: "ultra-claude-md",
        type: "warning",
        isActive: () => {
            let A = u2A();
            return A !== null && A.content.length > cKA
        },
        render: () => {
            let A = u2A();
            if (!A) return null;
            let Q = A.content.length;
            return NB.createElement(T, {
                flexDirection: "row",
                gap: 1
            }, NB.createElement(C, {
                color: "warning"
            }, G1.warning), NB.createElement(C, {
                color: "warning"
            }, "CLAUDE.md entries marked as IMPORTANT exceed", " ", cKA, " chars (", Q, " chars)", NB.createElement(C, {
                dimColor: !0
            }, " • /memory to edit")))
        }
    }, J17 = {
        id: "claude-ai-external-token",
        type: "warning",
        isActive: () => {
            let A = Ei();
            return zB() && (A.source === "ANTHROPIC_AUTH_TOKEN" || A.source === "apiKeyHelper")
        },
        render: () => {
            let A = Ei();
            return NB.createElement(T, {
                flexDirection: "row",
                marginTop: 1
            }, NB.createElement(C, {
                color: "warning"
            }, G1.warning), NB.createElement(C, {
                color: "warning"
            }, "Auth conflict: Using ", A.source, " instead of Claude account subscription token. Either unset ", A.source, ", or run `claude /logout`."))
        }
    }, X17 = {
        id: "api-key-conflict",
        type: "warning",
        isActive: () => {
            let {
                source: A
            } = nE({
                skipRetrievingKeyFromApiKeyHelper: !0
            });
            return !!kqA() && (A === "ANTHROPIC_API_KEY" || A === "apiKeyHelper")
        },
        render: () => {
            let {
                source: A
            } = nE({
                skipRetrievingKeyFromApiKeyHelper: !0
            });
            return NB.createElement(T, {
                flexDirection: "row",
                marginTop: 1
            }, NB.createElement(C, {
                color: "warning"
            }, G1.warning), NB.createElement(C, {
                color: "warning"
            }, "Auth conflict: Using ", A, " instead of Anthropic Console key. Either unset ", A, ", or run `claude /logout`."))
        }
    }, I17 = {
        id: "both-auth-methods",
        type: "warning",
        isActive: () => {
            let {
                source: A
            } = nE({
                skipRetrievingKeyFromApiKeyHelper: !0
            }), Q = Ei();
            return A !== "none" && Q.source !== "none" && !(A === "apiKeyHelper" && Q.source === "apiKeyHelper")
        },
        render: () => {
            let {
                source: A
            } = nE({
                skipRetrievingKeyFromApiKeyHelper: !0
            }), Q = Ei();
            return NB.createElement(T, {
                flexDirection: "column",
                marginTop: 1
            }, NB.createElement(T, {
                flexDirection: "row"
            }, NB.createElement(C, {
                color: "warning"
            }, G1.warning), NB.createElement(C, {
                color: "warning"
            }, "Auth conflict: Both a token (", Q.source, ") and an API key (", A, ") are set. This may lead to unexpected behavior.")), NB.createElement(T, {
                flexDirection: "column",
                marginLeft: 3
            }, NB.createElement(C, {
                color: "warning"
            }, "• Trying to use", " ", Q.source === "claude.ai" ? "claude.ai" : Q.source, "?", " ", A === "ANTHROPIC_API_KEY" ? 'Unset the ANTHROPIC_API_KEY environment variable, or claude /logout then say "No" to the API key approval before login.' : A === "apiKeyHelper" ? "Unset the apiKeyHelper setting." : "claude /logout"), NB.createElement(C, {
                color: "warning"
            }, "• Trying to use ", A, "?", " ", Q.source === "claude.ai" ? "claude /logout to sign out of claude.ai." : `Unset the ${Q.source} environment variable.`)))
        }
    }, W17 = {
        id: "sonnet-1m-welcome",
        type: "info",
        isActive: (A) => A.showSonnet1MNotice === !0,
        render: () => {
            return NB.createElement(T, {
                flexDirection: "column",
                marginTop: 1
            }, NB.createElement(C, {
                bold: !0
            }, "You now have access to Sonnet 4.5 with 1M context (uses more rate limits than Sonnet on long requests) • Update in /model"))
        }
    }, K17 = {
        id: "opus-4.5-available",
        type: "info",
        isActive: (A) => A.showOpus45Notice === !0,
        render: () => {
            let Q = x4() !== "firstParty",
                B = O6(),
                G = B === "max",
                Z = B === "team",
                Y = B === "pro",
                J = p3().includes("opus-4-5"),
                X;
            if (G || Z || J) X = NB.createElement(C, {
                dimColor: !0
            }, "Welcome to Opus 4.5");
            else if (Y)
                if (wZA()) X = NB.createElement(C, {
                    dimColor: !0
                }, "Welcome to Opus 4.5");
                else X = NB.createElement(C, {
                    dimColor: !0
                }, "/model to try Opus 4.5");
            else if (Q) X = NB.createElement(C, {
                dimColor: !0
            }, "/model to try Opus 4.5. Note: you may need to request access from your cloud provider");
            else X = NB.createElement(C, {
                dimColor: !0
            }, "/model to try Opus 4.5");
            return NB.createElement(T, {
                marginLeft: 1
            }, X)
        }
    }, V17 = {
        id: "large-agent-descriptions",
        type: "warning",
        isActive: (A) => {
            return wkA(A.agentDefinitions) > M4A
        },
        render: (A) => {
            let Q = wkA(A.agentDefinitions);
            return NB.createElement(T, {
                flexDirection: "row"
            }, NB.createElement(C, {
                color: "warning"
            }, G1.warning), NB.createElement(C, {
                color: "warning"
            }, "Large cumulative agent descriptions will impact performance (~", L3(Q), " tokens >", " ", L3(M4A), ")", NB.createElement(C, {
                dimColor: !0
            }, " • /agents to manage")))
        }
    }, H17 = {
        id: "jetbrains-plugin-install",
        type: "info",
        isActive: (A) => {
            if (!NTA()) return !1;
            if (!(A.config.autoInstallIdeExtension ?? !0)) return !1;
            let B = XWA();
            return B !== null && !wA2(B)
        },
        render: () => {
            let A = XWA(),
                Q = oH(A);
            return NB.createElement(T, {
                flexDirection: "row",
                gap: 1,
                marginLeft: 1
            }, NB.createElement(C, {
                color: "ide"
            }, G1.arrowUp), NB.createElement(C, null, "Install the ", NB.createElement(C, {
                color: "ide"
            }, Q), " plugin from the JetBrains Marketplace:", " ", NB.createElement(C, {
                bold: !0
            }, "https://docs.claude.com/s/claude-code-jetbrains")))
        }
    }, E17 = {
        id: "react-vulnerability",
        type: "warning",
        isActive: () => {
            if (!gZ(F17)) return !1;
            if ((dG().reactVulnerabilityWarningCount ?? 0) >= D17) return !1;
            return uU0()?.detected === !0
        },
        render: () => {
            let A = uU0();
            if (!A?.detected || !A.packageManager || !A.packageName) return null;
            let Q = _r2(A.packageManager, A.packageName),
                B = A.package === "next",
                G = B ? "CVE-2025-66478" : "CVE-2025-55182",
                Z = B ? `Next.js ${A.version}` : `${A.packageName}@${A.version}`;
            return NB.createElement(T, {
                flexDirection: "row",
                gap: 1
            }, NB.createElement(C, {
                color: "warning"
            }, G1.warning), NB.createElement(C, {
                color: "warning"
            }, Z, " has a critical vulnerability (", G, ") that could allow attackers to execute arbitrary code on your server. Run `", Q, "` to update."))
        }
    }, z17 = [E17, Z17, Y17, V17, J17, X17, I17, W17, K17, H17]
});

