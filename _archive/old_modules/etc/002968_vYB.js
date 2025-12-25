var vYB = U((I7G, yYB) => {
    var xYB = LA("child_process"),
        TYB = xYB.spawn,
        zo8 = xYB.exec;
    yYB.exports = function(A, Q, B) {
        if (typeof Q === "function" && B === void 0) B = Q, Q = void 0;
        if (A = parseInt(A), Number.isNaN(A))
            if (B) return B(Error("pid must be a number"));
            else throw Error("pid must be a number");
        var G = {},
            Z = {};
        switch (G[A] = [], Z[A] = 1, process.platform) {
            case "win32":
                zo8("taskkill /pid " + A + " /T /F", B);
                break;
            case "darwin":
                fp1(A, G, Z, function(Y) {
                    return TYB("pgrep", ["-P", Y])
                }, function() {
                    PYB(G, Q, B)
                });
                break;
            default:
                fp1(A, G, Z, function(Y) {
                    return TYB("ps", ["-o", "pid", "--no-headers", "--ppid", Y])
                }, function() {
                    PYB(G, Q, B)
                });
                break
        }
    };

    function PYB(A, Q, B) {
        var G = {};
        try {
            Object.keys(A).forEach(function(Z) {
                if (A[Z].forEach(function(Y) {
                        if (!G[Y]) SYB(Y, Q), G[Y] = 1
                    }), !G[Z]) SYB(Z, Q), G[Z] = 1
            })
        } catch (Z) {
            if (B) return B(Z);
            else throw Z
        }
        if (B) return B()
    }

    function SYB(A, Q) {
        try {
            process.kill(parseInt(A, 10), Q)
        } catch (B) {
            if (B.code !== "ESRCH") throw B
        }
    }

    function fp1(A, Q, B, G, Z) {
        var Y = G(A),
            J = "";
        Y.stdout.on("data", function(W) {
            var W = W.toString("ascii");
            J += W
        });
        var X = function(I) {
            if (delete B[A], I != 0) {
                if (Object.keys(B).length == 0) Z();
                return
            }
            J.match(/\d+/g).forEach(function(W) {
                W = parseInt(W, 10), Q[A].push(W), Q[W] = [], B[W] = 1, fp1(W, Q, B, G, Z)
            })
        };
        Y.on("close", X)
    }
});
