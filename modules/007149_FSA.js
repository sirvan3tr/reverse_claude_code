var FSA = O(() => {
    bA();
    DSA();
    YK();
    c1();
    Q0();
    WL();
    xo();
    Fw();
    hm = l(JA(), 1);
    So = {
        name: "LocalBashTask",
        type: "local_bash",
        async spawn(A, Q) {
            let {
                command: B,
                description: G,
                shellCommand: Z
            } = A, {
                setAppState: Y
            } = Q, J = JG1("local_bash");
            bu(J);
            let X = B3(async () => {
                    AJ2(J, Y)
                }),
                I = {
                    ...fm(J, "local_bash", G),
                    type: "local_bash",
                    status: "running",
                    command: B,
                    completionStatusSentInAttachment: !1,
                    shellCommand: Z,
                    unregisterCleanup: X,
                    stdoutLineCount: 0,
                    stderrLineCount: 0,
                    lastReportedStdoutLines: 0,
                    lastReportedStderrLines: 0
                };
            gm(I, Y);
            let W = Z.background(J);
            if (!W) return UW(J, Y, (K) => ({
                ...K,
                status: "failed",
                result: {
                    code: 1,
                    interrupted: !1
                },
                endTime: Date.now()
            })), FJ0(J, G, "failed", 1, Y), {
                taskId: J
            };
            return W.stdoutStream.on("data", (K) => {
                let V = K.toString();
                ku(J, V);
                let H = V.split(`
`).filter((D) => D.length > 0).length;
                UW(J, Y, (D) => ({
                    ...D,
                    stdoutLineCount: D.stdoutLineCount + H
                }))
            }), W.stderrStream.on("data", (K) => {
                let V = K.toString();
                ku(J, `[stderr] ${V}`);
                let H = V.split(`
`).filter((D) => D.length > 0).length;
                UW(J, Y, (D) => ({
                    ...D,
                    stderrLineCount: D.stderrLineCount + H
                }))
            }), Z.result.then((K) => {
                let V = !1;
                if (UW(J, Y, (H) => {
                        if (H.status === "killed") return V = !0, H;
                        return {
                            ...H,
                            status: K.code === 0 ? "completed" : "failed",
                            result: {
                                code: K.code,
                                interrupted: K.interrupted
                            },
                            shellCommand: null,
                            unregisterCleanup: void 0,
                            endTime: Date.now()
                        }
                    }), V) FJ0(J, G, "killed", K.code, Y);
                else {
                    let H = K.code === 0 ? "completed" : "failed";
                    FJ0(J, G, H, K.code, Y)
                }
            }), {
                taskId: J,
                cleanup: () => {
                    X()
                }
            }
        },
        async kill(A, Q) {
            AJ2(A, Q.setAppState)
        },
        renderStatus(A) {
            if (!EJ0(A)) return null;
            let {
                status: Q,
                command: B
            } = A;
            return hm.createElement(T, null, hm.createElement(C, {
                color: Q === "running" ? "warning" : Q === "completed" ? "success" : Q === "failed" ? "error" : "inactive"
            }, "[", Q, "] ", B))
        },
        renderOutput(A) {
            return hm.createElement(T, null, hm.createElement(C, null, A))
        },
        getProgressMessage(A) {
            if (!EJ0(A)) return null;
            let Q = A.stdoutLineCount - A.lastReportedStdoutLines,
                B = A.stderrLineCount - A.lastReportedStderrLines;
            if (Q === 0 && B === 0) return null;
            let G = [];
            if (Q > 0) G.push(`${Q} line${Q>1?"s":""} of stdout`);
            if (B > 0) G.push(`${B} line${B>1?"s":""} of stderr`);
            return `Background bash ${A.id} has new output: ${G.join(", ")}. Read ${A.outputFile} to see output.`
        }
    }
});

