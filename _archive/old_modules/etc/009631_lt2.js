async function lt2(A, Q, B, G, Z, Y) {
    n("tengu_input_background", {}), Y(!0);
    let J = {
            text: `<background-task-input>${A}</background-task-input>`,
            type: "text"
        },
        X = f0({
            content: PL({
                inputString: J.text,
                precedingInputBlocks: Q
            })
        });
    Z({
        jsx: QZ.createElement(T, {
            flexDirection: "column"
        }, QZ.createElement(q4A, {
            addMargin: !0,
            param: J
        }), QZ.createElement(k0, null, QZ.createElement(C, {
            dimColor: !0
        }, "Initializing session…"))),
        shouldHidePromptInput: !1
    });
    try {
        let I = await Cj2();
        if (!I.eligible) {
            let S = I.errors.map($j2).join(`

`);
            return {
                messages: [nF(), X, ...B, f0({
                    content: `<bash-stderr>Cannot launch remote Claude Code session.

${S}</bash-stderr>`
                })],
                shouldQuery: !1
            }
        }
        let W = await szB(),
            K = await dg(),
            V = await dn1(),
            H = W.commitsAheadOfDefaultBranch === 0;
        if ((W.hasUncommitted || W.hasUnpushed) && !H) {
            let S = await new Promise((u) => {
                Z({
                    jsx: QZ.createElement(T, {
                        flexDirection: "column"
                    }, QZ.createElement(q4A, {
                        addMargin: !0,
                        param: J
                    }), QZ.createElement(Ww0, {
                        issue: W,
                        branchName: K,
                        onDone: u,
                        color: "background"
                    })),
                    shouldHidePromptInput: !0
                })
            });
            if (S === "cancel") return {
                messages: [nF(), X, ...B, f0({
                    content: "<bash-stderr>Background task cancelled.</bash-stderr>"
                })],
                shouldQuery: !1
            };
            if (S === "commit-push") {
                let u = (c) => {
                    Z({
                        jsx: QZ.createElement(T, {
                            flexDirection: "column"
                        }, QZ.createElement(q4A, {
                            addMargin: !0,
                            param: J
                        }), QZ.createElement(Ww0, {
                            issue: W,
                            branchName: K,
                            onDone: () => {},
                            color: "background",
                            loadingState: c
                        })),
                        shouldHidePromptInput: !0
                    })
                };
                if (W.hasUncommitted) u("committing");
                else u("pushing");
                let g = `Background task: ${A.slice(0,60)}${A.length>60?"...":""}`,
                    s = await tzB(g, (c) => {
                        u(c)
                    });
                if (!s.success) return {
                    messages: [nF(), X, ...B, f0({
                        content: `<bash-stderr>Failed to commit and push changes:
${s.error}</bash-stderr>`
                    })],
                    shouldQuery: !1
                }
            }
        }
        let D = VP(),
            F = [];
        try {
            F = await kc(D)
        } catch (S) {
            k(`Could not read transcript file: ${S instanceof Error?S.message:String(S)}`)
        }
        let E = F.filter(jTA);
        Z({
            jsx: QZ.createElement(T, {
                flexDirection: "column"
            }, QZ.createElement(q4A, {
                addMargin: !0,
                param: J
            }), QZ.createElement(k0, null, QZ.createElement(C, {
                dimColor: !0
            }, "Creating background task…"))),
            shouldHidePromptInput: !1
        });
        let z = W.commitsAheadOfDefaultBranch === 0 ? V : K,
            $ = await ZyA({
                initialMessage: null,
                branchName: z,
                description: A,
                signal: G.abortController.signal
            });
        if (!$) throw Error("Failed to create remote session");
        if (E.length > 0)
            for (let S = 0; S < E.length; S++) {
                let u = E[S];
                if (!u) continue;
                if (!await A12($.id, u)) throw Error(`Failed to upload session history (message ${S+1}/${E.length})`)
            }
        if (!await oA2($.id, A)) throw Error("Failed to send user task message to remote session");
        let N = $.id,
            M = `r${N.substring(0,6)}`;
        bu(M);
        let j = {
            ...fm(M, "remote_agent", $.title),
            type: "remote_agent",
            status: "running",
            sessionId: N,
            command: A,
            title: $.title,
            todoList: [],
            log: [],
            deltaSummarySinceLastFlushToAttachment: null
        };
        gm(j, G.setAppState);
        let P = wj2($.id),
            b = qj2($.id);
        return {
            messages: [nF(), X, ...B, f0({
                content: `<background-task-output>This task is now running in the background.
Monitor it with /tasks or at ${P}

Or, resume it later with: ${b}</background-task-output>`
            })],
            shouldQuery: !1
        }
    } catch (I) {
        let W = I instanceof Error ? I.message : String(I);
        return {
            messages: [nF(), X, ...B, f0({
                content: `<bash-stderr>Failed to create background session: ${W}. Try running /login and signing in with a claude.ai account (not Console).</bash-stderr>`
            })],
            shouldQuery: !1
        }
    } finally {
        Z(null)
    }
}
