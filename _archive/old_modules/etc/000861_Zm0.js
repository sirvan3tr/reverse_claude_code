var Zm0 = U((Bm0, igA) => {
    var om9 = LA("tty"),
        lgA = LA("util");
    Bm0.init = Bd9;
    Bm0.log = em9;
    Bm0.formatArgs = sm9;
    Bm0.save = Ad9;
    Bm0.load = Qd9;
    Bm0.useColors = rm9;
    Bm0.destroy = lgA.deprecate(() => {}, "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    Bm0.colors = [6, 2, 3, 4, 5, 1];
    try {
        let A = Am0();
        if (A && (A.stderr || A).level >= 2) Bm0.colors = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
    } catch (A) {}
    Bm0.inspectOpts = Object.keys(process.env).filter((A) => {
        return /^debug_/i.test(A)
    }).reduce((A, Q) => {
        let B = Q.substring(6).toLowerCase().replace(/_([a-z])/g, (Z, Y) => {
                return Y.toUpperCase()
            }),
            G = process.env[Q];
        if (/^(yes|on|true|enabled)$/i.test(G)) G = !0;
        else if (/^(no|off|false|disabled)$/i.test(G)) G = !1;
        else if (G === "null") G = null;
        else G = Number(G);
        return A[B] = G, A
    }, {});

    function rm9() {
        return "colors" in Bm0.inspectOpts ? Boolean(Bm0.inspectOpts.colors) : om9.isatty(process.stderr.fd)
    }

    function sm9(A) {
        let {
            namespace: Q,
            useColors: B
        } = this;
        if (B) {
            let G = this.color,
                Z = "\x1B[3" + (G < 8 ? G : "8;5;" + G),
                Y = `  ${Z};1m${Q} \x1B[0m`;
            A[0] = Y + A[0].split(`
`).join(`
` + Y), A.push(Z + "m+" + igA.exports.humanize(this.diff) + "\x1B[0m")
        } else A[0] = tm9() + Q + " " + A[0]
    }

    function tm9() {
        if (Bm0.inspectOpts.hideDate) return "";
        return new Date().toISOString() + " "
    }

    function em9(...A) {
        return process.stderr.write(lgA.formatWithOptions(Bm0.inspectOpts, ...A) + `
`)
    }

    function Ad9(A) {
        if (A) process.env.DEBUG = A;
        else delete process.env.DEBUG
    }

    function Qd9() {
        return process.env.DEBUG
    }

    function Bd9(A) {
        A.inspectOpts = {};
        let Q = Object.keys(Bm0.inspectOpts);
        for (let B = 0; B < Q.length; B++) A.inspectOpts[Q[B]] = Bm0.inspectOpts[Q[B]]
    }
    igA.exports = sC1()(Bm0);
    var {
        formatters: Qm0
    } = igA.exports;
    Qm0.o = function(A) {
        return this.inspectOpts.colors = this.useColors, lgA.inspect(A, this.inspectOpts).split(`
`).map((Q) => Q.trim()).join(" ")
    };
    Qm0.O = function(A) {
        return this.inspectOpts.colors = this.useColors, lgA.inspect(A, this.inspectOpts)
    }
});
