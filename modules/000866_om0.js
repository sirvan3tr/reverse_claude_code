var om0 = U((zR7, am0) => {
    var J$1 = process.platform === "win32";

    function X$1(A, Q) {
        return Object.assign(Error(`${Q} ${A.command} ENOENT`), {
            code: "ENOENT",
            errno: "ENOENT",
            syscall: `${Q} ${A.command}`,
            path: A.command,
            spawnargs: A.args
        })
    }

    function pd9(A, Q) {
        if (!J$1) return;
        let B = A.emit;
        A.emit = function(G, Z) {
            if (G === "exit") {
                let Y = nm0(Z, Q);
                if (Y) return B.call(A, "error", Y)
            }
            return B.apply(A, arguments)
        }
    }

    function nm0(A, Q) {
        if (J$1 && A === 1 && !Q.file) return X$1(Q.original, "spawn");
        return null
    }

    function cd9(A, Q) {
        if (J$1 && A === 1 && !Q.file) return X$1(Q.original, "spawnSync");
        return null
    }
    am0.exports = {
        hookChildProcess: pd9,
        verifyENOENT: nm0,
        verifyENOENTSync: cd9,
        notFoundError: X$1
    }
});
