var $H0 = O(() => {
    bA();
    DSA();
    c1();
    Q0();
    WL();
    xo();
    Fw();
    zr();
    CZ();
    EB();
    P0A();
    zj2();
    Wd = l(JA(), 1);
    Uj2 = {
        name: "RemoteAgentTask",
        type: "remote_agent",
        async spawn(A, Q) {
            let {
                command: B,
                title: G
            } = A, {
                setAppState: Z,
                abortController: Y
            } = Q;
            k(`RemoteAgentTask spawning: ${G}`);
            let J = await ZyA({
                initialMessage: B,
                description: G,
                signal: Y.signal
            });
            if (!J) throw Error("Failed to create remote session");
            let X = J.id,
                I = `r${X.substring(0,6)}`;
            bu(I);
            let W = {
                ...fm(I, "remote_agent", G),
                type: "remote_agent",
                status: "running",
                sessionId: X,
                command: B,
                title: J.title || G,
                todoList: [],
                log: [],
                deltaSummarySinceLastFlushToAttachment: null
            };
            gm(W, Z);
            let K = Dx5(I, Q);
            return {
                taskId: I,
                cleanup: () => {
                    K()
                }
            }
        },
        async kill(A, Q) {
            UW(A, Q.setAppState, (B) => {
                if (B.status !== "running") return B;
                return {
                    ...B,
                    status: "killed",
                    endTime: Date.now()
                }
            }), k(`RemoteAgentTask ${A} marked as killed (local only)`)
        },
        renderStatus(A) {
            let Q = A,
                B = Q.status,
                G = Q.title;
            return Wd.createElement(T, null, Wd.createElement(C, {
                color: B === "running" ? "warning" : B === "completed" ? "success" : B === "failed" ? "error" : "inactive"
            }, "[", B, "] ", G))
        },
        renderOutput(A) {
            return Wd.createElement(T, null, Wd.createElement(C, null, A))
        },
        getProgressMessage(A) {
            let B = A.deltaSummarySinceLastFlushToAttachment;
            if (!B) return null;
            return `Remote task ${A.id} progress: ${B}. Read ${A.outputFile} to see full output.`
        }
    }
});

