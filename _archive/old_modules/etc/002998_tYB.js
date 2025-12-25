var tYB = ["assert", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"], cp1 = {}, qo8 = (A) => {
        console.error("[DEBUG] qo8 called, tYB length:", tYB ? tYB.length : 'undefined', "sYB type:", typeof sYB);
        if (typeof sYB === 'undefined') {
            console.error("[ERROR] sYB is undefined!");
            throw new Error("sYB (PassThrough) is not defined");
        }
        let Q = new sYB,
            B = new sYB;
        console.error("[DEBUG] qo8: created sYB instances");
        Q.write = (Z) => {
            A("stdout", Z)
        }, B.write = (Z) => {
            A("stderr", Z)
        };
        console.error("[DEBUG] qo8: creating console.Console");
        let G = new console.Console(Q, B);
        console.error("[DEBUG] qo8: patching console methods, tYB length:", tYB.length);
        for (let i = 0; i < tYB.length; i++) {
            let Z = tYB[i];
            try {
                process.stderr.write(`[DEBUG] qo8: patching console.${Z}...\n`);
                cp1[Z] = console[Z];
                process.stderr.write(`[DEBUG] qo8: saved original console.${Z}\n`);
                console[Z] = G[Z];
                process.stderr.write(`[DEBUG] qo8: assigned patched console.${Z}\n`);
            } catch (err) {
                process.stderr.write(`[DEBUG] qo8: error patching console.${Z}: ${err}\n`);
                throw err;
            }
        }
        process.stderr.write("[DEBUG] qo8: console patching completed, returning restore function\n");
        return () => {
            for (let Z of tYB) console[Z] = cp1[Z];
            cp1 = {}
        }
    },
    eYB = qo8;
