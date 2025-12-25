function V93(A, Q, B, G, Z) {
    let Y = Z || "bash",
        J = [`socat TCP-LISTEN:3128,fork,reuseaddr UNIX-CONNECT:${A} >/dev/null 2>&1 &`, `socat TCP-LISTEN:1080,fork,reuseaddr UNIX-CONNECT:${Q} >/dev/null 2>&1 &`, 'trap "kill %1 %2 2>/dev/null; exit" EXIT'];
    if (G) {
        let X = kA1();
        if (!X) throw Error("apply-seccomp binary not found. This should have been caught earlier. Ensure vendor/seccomp/{x64,arm64}/apply-seccomp binaries are included in the package.");
        let I = E0A.default.quote([X, G, Y, "-c", B]),
            W = [...J, I].join(`
`);
        return `${Y} -c ${E0A.default.quote([W])}`
    } else {
        let X = [...J, `eval ${E0A.default.quote([B])}`].join(`
`);
        return `${Y} -c ${E0A.default.quote([X])}`
    }
}
