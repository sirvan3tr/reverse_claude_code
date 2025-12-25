var tE2 = U((HCZ, sE2) => {
    sE2.exports = UI0;

    function UI0(A, Q) {
        if (typeof A === "string") Q = A, A = void 0;
        var B = [];

        function G(Y) {
            if (typeof Y !== "string") {
                var J = Z();
                if (UI0.verbose) console.log("codegen: " + J);
                if (J = "return " + J, Y) {
                    var X = Object.keys(Y),
                        I = Array(X.length + 1),
                        W = Array(X.length),
                        K = 0;
                    while (K < X.length) I[K] = X[K], W[K] = Y[X[K++]];
                    return I[K] = J, Function.apply(null, I).apply(null, W)
                }
                return Function(J)()
            }
            var V = Array(arguments.length - 1),
                H = 0;
            while (H < V.length) V[H] = arguments[++H];
            if (H = 0, Y = Y.replace(/%([%dfijs])/g, function(F, E) {
                    var z = V[H++];
                    switch (E) {
                        case "d":
                        case "f":
                            return String(Number(z));
                        case "i":
                            return String(Math.floor(z));
                        case "j":
                            return JSON.stringify(z);
                        case "s":
                            return String(z)
                    }
                    return "%"
                }), H !== V.length) throw Error("parameter count mismatch");
            return B.push(Y), G
        }

        function Z(Y) {
            return "function " + (Y || Q || "") + "(" + (A && A.join(",") || "") + `){
  ` + B.join(`
  `) + `
}`
        }
        return G.toString = Z, G
    }
    UI0.verbose = !1
});
