var uWB = O(() => {
    ctA();
    $l1();
    Ul1();
    atA();
    MWB();
    _l1();
    lNA();
    jl1();
    Ti();
    XeA();
    oc1();
    oNA();
    Kv = l(JA(), 1), vt8 = process.platform !== "win32";
    KeA = class KeA extends Kv.PureComponent {
        static displayName = "InternalApp";
        static getDerivedStateFromError(A) {
            return {
                error: A
            }
        }
        state = {
            isFocusEnabled: !0,
            activeFocusId: void 0,
            focusables: [],
            error: void 0
        };
        rawModeEnabledCount = 0;
        internal_eventEmitter = new _i;
        keyParseState = jWB;
        incompleteEscapeTimer = null;
        NORMAL_TIMEOUT = 50;
        PASTE_TIMEOUT = 500;
        isRawModeSupported() {
            return this.props.stdin.isTTY
        }
        render() {
            return Kv.default.createElement(nNA.Provider, {
                value: {
                    columns: this.props.terminalColumns,
                    rows: this.props.terminalRows
                }
            }, Kv.default.createElement(nU.Provider, {
                value: this.props.ink2
            }, Kv.default.createElement(ltA.Provider, {
                value: {
                    exit: this.handleExit
                }
            }, Kv.default.createElement(Nl1, {
                initialState: this.props.initialTheme
            }, Kv.default.createElement(itA.Provider, {
                value: {
                    stdin: this.props.stdin,
                    setRawMode: this.handleSetRawMode,
                    isRawModeSupported: this.isRawModeSupported(),
                    internal_exitOnCtrlC: this.props.exitOnCtrlC,
                    internal_eventEmitter: this.internal_eventEmitter
                }
            }, Kv.default.createElement(ntA.Provider, {
                value: {
                    activeId: this.state.activeFocusId,
                    add: this.addFocusable,
                    remove: this.removeFocusable,
                    activate: this.activateFocusable,
                    deactivate: this.deactivateFocusable,
                    enableFocus: this.enableFocus,
                    disableFocus: this.disableFocus,
                    focusNext: this.focusNext,
                    focusPrevious: this.focusPrevious,
                    focus: this.focus
                }
            }, this.state.error ? Kv.default.createElement(Rl1, {
                error: this.state.error
            }) : this.props.children))))))
        }
        componentDidMount() {
            if (this.props.stdout.isTTY) this.props.stdout.write(aNA)
        }
        componentWillUnmount() {
            if (this.props.stdout.isTTY) this.props.stdout.write(e1A);
            if (this.incompleteEscapeTimer) clearTimeout(this.incompleteEscapeTimer), this.incompleteEscapeTimer = null;
            if (this.isRawModeSupported()) this.handleSetRawMode(!1)
        }
        componentDidCatch(A) {
            this.handleExit(A)
        }
        handleSetRawMode = (A) => {
            let {
                stdin: Q
            } = this.props;
            if (!this.isRawModeSupported())
                if (Q === process.stdin) throw Error(`Raw mode is not supported on the current process.stdin, which Ink uses as input stream by default.
Read about how to prevent this error on https://github.com/vadimdemedes/ink/#israwmodesupported`);
                else throw Error(`Raw mode is not supported on the stdin provided to Ink.
Read about how to prevent this error on https://github.com/vadimdemedes/ink/#israwmodesupported`);
            if (Q.setEncoding("utf8"), A) {
                if (this.rawModeEnabledCount === 0) Q.ref(), Q.setRawMode(!0), Q.addListener("readable", this.handleReadable), this.props.stdout.write(bWB);
                this.rawModeEnabledCount++;
                return
            }
            if (--this.rawModeEnabledCount === 0) this.props.stdout.write(fWB), Q.setRawMode(!1), Q.removeListener("readable", this.handleReadable), Q.unref()
        };
        flushIncomplete = () => {
            if (this.incompleteEscapeTimer = null, !this.keyParseState.incomplete) return;
            this.processInput(null)
        };
        processInput = (A) => {
            let [Q, B] = TWB(this.keyParseState, A);
            if (this.keyParseState = B, Q.length > 0) Mi.discreteUpdates(kt8, this, Q, void 0, void 0);
            if (this.keyParseState.incomplete) {
                if (this.incompleteEscapeTimer) clearTimeout(this.incompleteEscapeTimer);
                this.incompleteEscapeTimer = setTimeout(this.flushIncomplete, this.keyParseState.mode === "IN_PASTE" ? this.PASTE_TIMEOUT : this.NORMAL_TIMEOUT)
            }
        };
        handleReadable = () => {
            let A;
            while ((A = this.props.stdin.read()) !== null) this.processInput(A)
        };
        handleInput = (A) => {
            if (A === "\x03" && this.props.exitOnCtrlC) this.handleExit();
            if (A === "\x1A" && vt8) this.handleSuspend();
            if (A === yt8 && this.state.activeFocusId) this.setState({
                activeFocusId: void 0
            });
            if (this.state.isFocusEnabled && this.state.focusables.length > 0) {
                if (A === St8) this.focusNext();
                if (A === xt8) this.focusPrevious()
            }
        };
        handleExit = (A) => {
            if (this.isRawModeSupported()) this.handleSetRawMode(!1);
            this.props.onExit(A)
        };
        handleSuspend = () => {
            if (!this.isRawModeSupported()) return;
            let A = this.rawModeEnabledCount;
            while (this.rawModeEnabledCount > 0) this.handleSetRawMode(!1);
            if (this.props.stdout.isTTY) this.props.stdout.write(e1A), this.props.stdout.write(gWB);
            this.internal_eventEmitter.emit("suspend");
            let Q = () => {
                for (let B = 0; B < A; B++)
                    if (this.isRawModeSupported()) this.handleSetRawMode(!0);
                if (this.props.stdout.isTTY) this.props.stdout.write(aNA), this.props.stdout.write(hWB);
                this.internal_eventEmitter.emit("resume"), process.removeListener("SIGCONT", Q)
            };
            process.on("SIGCONT", Q), process.kill(process.pid, "SIGSTOP")
        };
        enableFocus = () => {
            this.setState({
                isFocusEnabled: !0
            })
        };
        disableFocus = () => {
            this.setState({
                isFocusEnabled: !1
            })
        };
        focus = (A) => {
            this.setState((Q) => {
                if (!Q.focusables.some((G) => G?.id === A)) return Q;
                return {
                    activeFocusId: A
                }
            })
        };
        focusNext = () => {
            this.setState((A) => {
                let Q = A.focusables.find((G) => G.isActive)?.id;
                return {
                    activeFocusId: this.findNextFocusable(A) ?? Q
                }
            })
        };
        focusPrevious = () => {
            this.setState((A) => {
                let Q = A.focusables.findLast((G) => G.isActive)?.id;
                return {
                    activeFocusId: this.findPreviousFocusable(A) ?? Q
                }
            })
        };
        addFocusable = (A, {
            autoFocus: Q
        }) => {
            this.setState((B) => {
                let G = B.activeFocusId;
                if (!G && Q) G = A;
                return {
                    activeFocusId: G,
                    focusables: [...B.focusables, {
                        id: A,
                        isActive: !0
                    }]
                }
            })
        };
        removeFocusable = (A) => {
            this.setState((Q) => ({
                activeFocusId: Q.activeFocusId === A ? void 0 : Q.activeFocusId,
                focusables: Q.focusables.filter((B) => {
                    return B.id !== A
                })
            }))
        };
        activateFocusable = (A) => {
            this.setState((Q) => ({
                focusables: Q.focusables.map((B) => {
                    if (B.id !== A) return B;
                    return {
                        id: A,
                        isActive: !0
                    }
                })
            }))
        };
        deactivateFocusable = (A) => {
            this.setState((Q) => ({
                activeFocusId: Q.activeFocusId === A ? void 0 : Q.activeFocusId,
                focusables: Q.focusables.map((B) => {
                    if (B.id !== A) return B;
                    return {
                        id: A,
                        isActive: !1
                    }
                })
            }))
        };
        findNextFocusable = (A) => {
            let Q = A.focusables.findIndex((B) => {
                return B.id === A.activeFocusId
            });
            for (let B = Q + 1; B < A.focusables.length; B++) {
                let G = A.focusables[B];
                if (G?.isActive) return G.id
            }
            return
        };
        findPreviousFocusable = (A) => {
            let Q = A.focusables.findIndex((B) => {
                return B.id === A.activeFocusId
            });
            for (let B = Q - 1; B >= 0; B--) {
                let G = A.focusables[B];
                if (G?.isActive) return G.id
            }
            return
        }
    }
});

