var Zp0, Wc9 = 1e8,
    Kc9 = ({
        env: A,
        extendEnv: Q,
        preferLocal: B,
        localDir: G,
        execPath: Z
    }) => {
        let Y = Q ? {
            ...IuA.env,
            ...A
        } : A;
        if (B) return em0({
            env: Y,
            cwd: G,
            execPath: Z
        });
        return Y
    },
    Yp0 = (A, Q, B = {}) => {
        let G = Zp0.default._parse(A, Q, B);
        if (A = G.command, Q = G.args, B = G.options, B = {
                maxBuffer: Wc9,
                buffer: !0,
                stripFinalNewline: !0,
                extendEnv: !0,
                preferLocal: !1,
                localDir: B.cwd || IuA.cwd(),
                execPath: IuA.execPath,
                encoding: "utf8",
                reject: !0,
                cleanup: !0,
                all: !1,
                windowsHide: !0,
                verbose: Qp0,
                ...B
            }, B.env = Kc9(B), B.stdio = Dd0(B), IuA.platform === "win32" && Ic9.basename(A, ".exe") === "cmd") Q.unshift("/q");
        return {
            file: A,
            args: Q,
            options: B,
            parsed: G
        }
    },
    BzA = (A, Q, B) => {
        if (typeof Q !== "string" && !Xc9.isBuffer(Q)) return B === void 0 ? void 0 : "";
        if (A.stripFinalNewline) return V$1(Q);
        return Q
    },
    Vc9 = ({
        input: A,
        inputFile: Q,
        stdio: B
    }) => A === void 0 && Q === void 0 && B === void 0 ? {
        stdin: "inherit"
    } : {},
    Gp0 = (A = {}) => ({
        preferLocal: !0,
        ...Vc9(A),
        ...A
    }),
    t_7;
