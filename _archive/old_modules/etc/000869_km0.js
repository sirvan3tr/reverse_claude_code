var km0 = U((VR7, vm0) => {
    var xm0 = LA("path"),
        Od9 = Tm0(),
        Md9 = Sm0();

    function ym0(A, Q) {
        let B = A.options.env || process.env,
            G = process.cwd(),
            Z = A.options.cwd != null,
            Y = Z && process.chdir !== void 0 && !process.chdir.disabled;
        if (Y) try {
            process.chdir(A.options.cwd)
        } catch (X) {}
        let J;
        try {
            J = Od9.sync(A.command, {
                path: B[Md9({
                    env: B
                })],
                pathExt: Q ? xm0.delimiter : void 0
            })
        } catch (X) {} finally {
            if (Y) process.chdir(G)
        }
        if (J) J = xm0.resolve(Z ? A.options.cwd : "", J);
        return J
    }

    function Rd9(A) {
        return ym0(A) || ym0(A, !0)
    }
    vm0.exports = Rd9
});
