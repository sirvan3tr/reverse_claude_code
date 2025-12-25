async function Oa5(A, Q, B, G, Z, Y, J) {
    let X = wS(A, G.options.commands);
    if (X.userInvocable === !1) return {
        messages: [f0({
            content: PL({
                inputString: `/${A}`,
                precedingInputBlocks: Z
            })
        }), f0({
            content: `This slash command can only be invoked by Claude, not directly by users. Ask Claude to run /${A} for you.`
        })],
        shouldQuery: !1,
        command: X
    };
    try {
        switch (X.type) {
            case "local-jsx":
                return new Promise((I) => {
                    X.call((W, K) => {
                        if (B(null), K?.display === "skip") {
                            I({
                                messages: [],
                                shouldQuery: !1,
                                command: X
                            });
                            return
                        }
                        I({
                            messages: K?.display === "system" ? [bC0(eI1(X, Q)), bC0(`<local-command-stdout>${W}</local-command-stdout>`)] : [f0({
                                content: PL({
                                    inputString: eI1(X, Q),
                                    precedingInputBlocks: Z
                                })
                            }), W ? f0({
                                content: `<local-command-stdout>${W}</local-command-stdout>`
                            }) : f0({
                                content: `<local-command-stdout>${XL}</local-command-stdout>`
                            })],
                            shouldQuery: K?.shouldQuery ?? !1,
                            command: X
                        })
                    }, G, Q).then((W) => {
                        if (G.options.isNonInteractiveSession) {
                            I({
                                messages: [],
                                shouldQuery: !1,
                                command: X
                            });
                            return
                        }
                        B({
                            jsx: W,
                            shouldHidePromptInput: !0,
                            showSpinner: !1,
                            isLocalJSXCommand: !1
                        })
                    })
                });
            case "local": {
                let I = f0({
                    content: PL({
                        inputString: eI1(X, Q),
                        precedingInputBlocks: Z
                    })
                });
                try {
                    let W = nF(),
                        K = await X.call(Q, G);
                    if (K.type === "skip") return {
                        messages: [],
                        shouldQuery: !1,
                        command: X
                    };
                    if (!G.options.isNonInteractiveSession) process.stdout.write("\x1B[?25l");
                    if (K.type === "compact") {
                        let {
                            boundaryMarker: V,
                            summaryMessages: H,
                            attachments: D,
                            hookResults: F
                        } = K.compactionResult;
                        return {
                            messages: [V, ...H, W, I, ...K.displayText ? [f0({
                                content: `<local-command-stdout>${K.displayText}</local-command-stdout>`,
                                timestamp: new Date(Date.now() + 100).toISOString()
                            })] : [], ...D, ...F],
                            shouldQuery: !1,
                            command: X
                        }
                    }
                    return {
                        messages: [I, f0({
                            content: `<local-command-stdout>${K.value}</local-command-stdout>`
                        })],
                        shouldQuery: !1,
                        command: X
                    }
                } catch (W) {
                    return t(W), {
                        messages: [I, f0({
                            content: `<local-command-stderr>${String(W)}</local-command-stderr>`
                        })],
                        shouldQuery: !1,
                        command: X
                    }
                }
            }
            case "prompt":
                try {
                    return await Rd2(X, Q, G, Z, Y)
                } catch (I) {
                    return {
                        messages: [f0({
                            content: PL({
                                inputString: eI1(X, Q),
                                precedingInputBlocks: Z
                            })
                        }), f0({
                            content: `<local-command-stderr>${String(I)}</local-command-stderr>`
                        })],
                        shouldQuery: !1,
                        command: X
                    }
                }
        }
    } catch (I) {
        if (I instanceof gx) return {
            messages: [f0({
                content: PL({
                    inputString: I.message,
                    precedingInputBlocks: Z
                })
            })],
            shouldQuery: !1,
            command: X
        };
        throw I
    }
}

