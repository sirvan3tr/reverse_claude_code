var Hp9 = ({
        timedOut: A,
        timeout: Q,
        errorCode: B,
        signal: G,
        signalDescription: Z,
        exitCode: Y,
        isCanceled: J
    }) => {
        if (A) return `timed out after ${Q} milliseconds`;
        if (J) return "was canceled";
        if (B !== void 0) return `failed with ${B}`;
        if (G !== void 0) return `was killed with ${G} (${Z})`;
        if (Y !== void 0) return `failed with exit code ${Y}`;
        return "failed"
    },
    eEA = ({
        stdout: A,
        stderr: Q,
        all: B,
        error: G,
        signal: Z,
        exitCode: Y,
        command: J,
        escapedCommand: X,
        timedOut: I,
        isCanceled: W,
        killed: K,
        parsed: {
            options: {
                timeout: V,
                cwd: H = Vp9.cwd()
            }
        }
    }) => {
        Y = Y === null ? void 0 : Y, Z = Z === null ? void 0 : Z;
        let D = Z === void 0 ? void 0 : Kd0[Z].description,
            F = G && G.code,
            z = `Command ${Hp9({timedOut:I,timeout:V,errorCode:F,signal:Z,signalDescription:D,exitCode:Y,isCanceled:W})}: ${J}`,
            $ = Object.prototype.toString.call(G) === "[object Error]",
            L = $ ? `${z}
${G.message}` : z,
            N = [L, Q, A].filter(Boolean).join(`
`);
        if ($) G.originalMessage = G.message, G.message = N;
        else G = Error(N);
        if (G.shortMessage = L, G.command = J, G.escapedCommand = X, G.exitCode = Y, G.signal = Z, G.signalDescription = D, G.stdout = A, G.stderr = Q, G.cwd = H, B !== void 0) G.all = B;
        if ("bufferedData" in G) delete G.bufferedData;
        return G.failed = !0, G.timedOut = Boolean(I), G.isCanceled = W, G.killed = K && !I, G
    };
