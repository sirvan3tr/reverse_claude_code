function D_A(A, Q, B, G, Z, Y, J) {
    if (!J) J = {};
    if (typeof J === "function") J = {
        callback: J
    };
    if (typeof J.context > "u") J.context = 4;
    if (J.newlineIsToken) throw Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
    if (!J.callback) return W($91(B, G, J));
    else {
        var X = J,
            I = X.callback;
        $91(B, G, LdB(LdB({}, J), {}, {
            callback: function(V) {
                var H = W(V);
                I(H)
            }
        }))
    }

    function W(K) {
        if (!K) return;
        K.push({
            value: "",
            lines: []
        });

        function V(b) {
            return b.map(function(S) {
                return " " + S
            })
        }
        var H = [],
            D = 0,
            F = 0,
            E = [],
            z = 1,
            $ = 1,
            L = function() {
                var S = K[N],
                    u = S.lines || TP3(S.value);
                if (S.lines = u, S.added || S.removed) {
                    var g;
                    if (!D) {
                        var s = K[N - 1];
                        if (D = z, F = $, s) E = J.context > 0 ? V(s.lines.slice(-J.context)) : [], D -= E.length, F -= E.length
                    }
                    if ((g = E).push.apply(g, GQ0(u.map(function(QA) {
                            return (S.added ? "+" : "-") + QA
                        }))), S.added) $ += u.length;
                    else z += u.length
                } else {
                    if (D)
                        if (u.length <= J.context * 2 && N < K.length - 2) {
                            var c;
                            (c = E).push.apply(c, GQ0(V(u)))
                        } else {
                            var v, d = Math.min(u.length, J.context);
                            (v = E).push.apply(v, GQ0(V(u.slice(0, d))));
                            var e = {
                                oldStart: D,
                                oldLines: z - D + d,
                                newStart: F,
                                newLines: $ - F + d,
                                lines: E
                            };
                            H.push(e), D = 0, F = 0, E = []
                        } z += u.length, $ += u.length
                }
            };
        for (var N = 0; N < K.length; N++) L();
        for (var M = 0, R = H; M < R.length; M++) {
            var j = R[M];
            for (var P = 0; P < j.lines.length; P++)
                if (j.lines[P].endsWith(`
`)) j.lines[P] = j.lines[P].slice(0, -1);
                else j.lines.splice(P + 1, 0, "\\ No newline at end of file"), P++
        }
        return {
            oldFileName: A,
            newFileName: Q,
            oldHeader: Z,
            newHeader: Y,
            hunks: H
        }
    }
}

