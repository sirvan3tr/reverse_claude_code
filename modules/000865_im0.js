var im0 = U((ER7, lm0) => {
    var kd9 = LA("path"),
        pm0 = km0(),
        cm0 = bm0(),
        bd9 = dm0(),
        fd9 = process.platform === "win32",
        hd9 = /\.(?:com|exe)$/i,
        gd9 = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;

    function ud9(A) {
        A.file = pm0(A);
        let Q = A.file && bd9(A.file);
        if (Q) return A.args.unshift(A.file), A.command = Q, pm0(A);
        return A.file
    }

    function md9(A) {
        if (!fd9) return A;
        let Q = ud9(A),
            B = !hd9.test(Q);
        if (A.options.forceShell || B) {
            let G = gd9.test(Q);
            A.command = kd9.normalize(A.command), A.command = cm0.command(A.command), A.args = A.args.map((Y) => cm0.argument(Y, G));
            let Z = [A.command].concat(A.args).join(" ");
            A.args = ["/d", "/s", "/c", `"${Z}"`], A.command = process.env.comspec || "cmd.exe", A.options.windowsVerbatimArguments = !0
        }
        return A
    }

    function dd9(A, Q, B) {
        if (Q && !Array.isArray(Q)) B = Q, Q = null;
        Q = Q ? Q.slice(0) : [], B = Object.assign({}, B);
        let G = {
            command: A,
            args: Q,
            options: B,
            file: void 0,
            original: {
                command: A,
                args: Q
            }
        };
        return B.shell ? G : md9(G)
    }
    lm0.exports = dd9
});
