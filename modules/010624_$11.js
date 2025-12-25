var $11 = O(() => {
    m6();
    bA();
    NY();
    HQ();
    lY();
    sn1();
    k4();
    QN0();
    hH();
    KZ();
    lb = l(JA(), 1);
    t97 = {
        type: "local-jsx",
        name: "add-dir",
        description: "Add a new working directory",
        argumentHint: "<path>",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q, B) {
            v9("multi-directory");
            let G = B.trim();
            if (!G) return lb.default.createElement(AH1, {
                onExit: A,
                initialTab: "workspace"
            });
            let Z = await Q.getAppState(),
                Y = tLA(G, Z.toolPermissionContext);
            if (Y.resultType !== "success") {
                let J = eLA(Y);
                return lb.default.createElement(s97, {
                    message: J,
                    args: B,
                    onDone: () => A(J)
                })
            }
            return lb.default.createElement(C11, {
                directoryPath: Y.absolutePath,
                permissionContext: Z.toolPermissionContext,
                onAddDirectory: async (J, X) => {
                    let W = {
                            type: "addDirectories",
                            directories: [J],
                            destination: X ? "localSettings" : "session"
                        },
                        K = await Q.getAppState(),
                        V = WW(K.toolPermissionContext, W);
                    Q.setAppState((F) => ({
                        ...F,
                        toolPermissionContext: V
                    }));
                    let H;
                    if (X) try {
                        $v(W), H = `Added ${V1.bold(J)} as a working directory and saved to local settings`
                    } catch (F) {
                        H = `Added ${V1.bold(J)} as a working directory. Failed to save to local settings: ${F instanceof Error?F.message:"Unknown error"}`
                    } else H = `Added ${V1.bold(J)} as a working directory for this session`;
                    let D = `${H} ${V1.dim("· /permissions to manage")}`;
                    A(D)
                },
                onCancel: () => {
                    A(`Did not add ${V1.bold(Y.absolutePath)} as a working directory.`)
                }
            })
        },
        userFacingName() {
            return "add-dir"
        }
    }, P89 = t97
});

