var lt8 = (A, Q) => {
        process.stderr.write("[DEBUG] lt8 called\n");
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
            };
        process.stderr.write("[DEBUG] About to create/get VeA instance\n");
        let Z = at8(G.stdout, () => new VeA(G));
        process.stderr.write("[DEBUG] VeA instance created, about to call Z.render()\n");
        Z.render(A);
        process.stderr.write("[DEBUG] Z.render() called, returning result object\n");
        return {
            rerender: Z.render,
            unmount() {
                Z.unmount()
            },
            waitUntilExit: Z.waitUntilExit,
            cleanup: () => GT.delete(G.stdout)
        }
    },
    it8 = async (A, Q) => {
        process.stderr.write("[DEBUG] it8 called, about to call AXB()\n");
        await AXB();
        process.stderr.write("[DEBUG] AXB() completed, about to call lt8()\n");
        let result = lt8(A, Q);
        process.stderr.write("[DEBUG] lt8() completed, returning result\n");
        return result;
    }, c3 = it8, nt8 = (A = {}) => {
        if (A instanceof ct8) return {
            stdout: A,
            stdin: process.stdin
        };
        return A
    }, at8 = (A, Q) => {
        process.stderr.write("[DEBUG] at8 called, checking cache\n");
        let B = GT.get(A);
        if (!B) {
            process.stderr.write("[DEBUG] Cache miss, creating new VeA instance\n");
            B = Q();
            process.stderr.write("[DEBUG] VeA instance created, adding to cache\n");
            GT.set(A, B);
            process.stderr.write("[DEBUG] VeA instance added to cache\n");
        } else {
            process.stderr.write("[DEBUG] Using cached VeA instance\n");
        }
        return B
    };
