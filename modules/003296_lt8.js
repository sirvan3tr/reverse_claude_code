var lt8 = (A, Q) => {
        let B = nt8(Q),
            G = {
                stdout: process.stdout,
                stdin: process.stdin,
                stderr: process.stderr,
                debug: !1,
                exitOnCtrlC: !0,
                patchConsole: !0,
                ...B,
                theme: B.theme ?? b1().theme,
                ink2: B.ink2 ?? oE()
            },
            Z = at8(G.stdout, () => new VeA(G));
        return Z.render(A), {
            rerender: Z.render,
            unmount() {
                Z.unmount()
            },
            waitUntilExit: Z.waitUntilExit,
            cleanup: () => GT.delete(G.stdout)
        }
    },
    it8 = async (A, Q) => {
        return await AXB(), lt8(A, Q)
    }, c3, nt8 = (A = {}) => {
        if (A instanceof ct8) return {
            stdout: A,
            stdin: process.stdin
        };
        return A
    }, at8 = (A, Q) => {
        let B = GT.get(A);
        if (!B) B = Q(), GT.set(A, B);
        return B
    };
