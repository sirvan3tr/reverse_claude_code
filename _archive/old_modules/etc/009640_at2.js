async function at2(A, Q, B, G, Z, Y) {
    v9("bash-mode"), n("tengu_input_bash", {}), Y(!0);
    let J = f0({
            content: PL({
                inputString: `<bash-input>${A}</bash-input>`,
                precedingInputBlocks: Q
            })
        }),
        X;
    Z({
        jsx: gb.createElement(Vw0, {
            input: A,
            progress: null,
            verbose: G.options.verbose
        }),
        shouldHidePromptInput: !1
    });
    try {
        let I = {
                ...G,
                setToolJSX: (D) => {
                    X = D?.jsx
                }
            },
            K = (await M9.call({
                command: A,
                dangerouslyDisableSandbox: !0
            }, I, void 0, void 0, (D) => {
                Z({
                    jsx: gb.createElement(gb.Fragment, null, gb.createElement(Vw0, {
                        input: A,
                        progress: D.data,
                        verbose: G.options.verbose
                    }), X),
                    shouldHidePromptInput: !1,
                    showSpinner: !1
                })
            })).data;
        if (!K) throw Error("No result received from bash command");
        let V = K.stderr,
            H = await G.getAppState();
        if (aK1(H.toolPermissionContext)) V = nK1(V);
        return {
            messages: [nF(), J, ...B, f0({
                content: `<bash-stdout>${K.stdout}</bash-stdout><bash-stderr>${V}</bash-stderr>`
            })],
            shouldQuery: !1
        }
    } catch (I) {
        if (I instanceof ux) {
            if (I.interrupted) return {
                messages: [nF(), J, f0({
                    content: wDA
                }), ...B],
                shouldQuery: !1
            };
            return {
                messages: [nF(), J, ...B, f0({
                    content: `<bash-stdout>${I.stdout}</bash-stdout><bash-stderr>${I.stderr}</bash-stderr>`
                })],
                shouldQuery: !1
            }
        }
        return {
            messages: [nF(), J, ...B, f0({
                content: `<bash-stderr>Command failed: ${I instanceof Error?I.message:String(I)}</bash-stderr>`
            })],
            shouldQuery: !1
        }
    } finally {
        Z(null)
    }
}
