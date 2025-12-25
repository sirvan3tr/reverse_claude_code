var agA = U((mq) => {
    var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2117/node_modules/spawn-rx/lib/src",
        jO = mq && mq.__assign || function() {
            return jO = Object.assign || function(A) {
                for (var Q, B = 1, G = arguments.length; B < G; B++) {
                    Q = arguments[B];
                    for (var Z in Q)
                        if (Object.prototype.hasOwnProperty.call(Q, Z)) A[Z] = Q[Z]
                }
                return A
            }, jO.apply(this, arguments)
        },
        Kd9 = mq && mq.__rest || function(A, Q) {
            var B = {};
            for (var G in A)
                if (Object.prototype.hasOwnProperty.call(A, G) && Q.indexOf(G) < 0) B[G] = A[G];
            if (A != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var Z = 0, G = Object.getOwnPropertySymbols(A); Z < G.length; Z++)
                    if (Q.indexOf(G[Z]) < 0 && Object.prototype.propertyIsEnumerable.call(A, G[Z])) B[G[Z]] = A[G[Z]]
            }
            return B
        },
        Vd9 = mq && mq.__spreadArray || function(A, Q, B) {
            if (B || arguments.length === 2) {
                for (var G = 0, Z = Q.length, Y; G < Z; G++)
                    if (Y || !(G in Q)) {
                        if (!Y) Y = Array.prototype.slice.call(Q, 0, G);
                        Y[G] = Q[G]
                    }
            }
            return A.concat(Y || Array.prototype.slice.call(Q))
        };
    Object.defineProperty(mq, "__esModule", {
        value: !0
    });
    mq.findActualExecutable = ngA;
    mq.spawnDetached = A$1;
    mq.spawn = sEA;
    mq.spawnDetachedPromise = Ed9;
    mq.spawnPromise = zd9;
    var oEA = LA("path"),
        Hd9 = LA("net"),
        rEA = LA("fs"),
        Mc = uu0(),
        Ym0 = iu0(),
        Dd9 = LA("child_process"),
        Fd9 = st(),
        Im0 = process.platform === "win32",
        L3A = (0, Fd9.default)("spawn-rx");

    function Jm0(A) {
        try {
            return rEA.statSync(A)
        } catch (Q) {
            return null
        }
    }

    function Xm0(A) {
        if (A.match(/[\\/]/)) return L3A("Path has slash in directory, bailing"), A;
        var Q = oEA.join(".", A);
        if (Jm0(Q)) return L3A("Found executable in currect directory: ".concat(Q)), rEA.realpathSync(Q);
        var B = process.env.PATH.split(Im0 ? ";" : ":");
        for (var G = 0, Z = B; G < Z.length; G++) {
            var Y = Z[G],
                J = oEA.join(Y, A);
            if (Jm0(J)) return rEA.realpathSync(J)
        }
        return L3A("Failed to find executable anywhere in path"), A
    }

    function ngA(A, Q) {
        if (process.platform !== "win32") return {
            cmd: Xm0(A),
            args: Q
        };
        if (!rEA.existsSync(A)) {
            var B = [".exe", ".bat", ".cmd", ".ps1"];
            for (var G = 0, Z = B; G < Z.length; G++) {
                var Y = Z[G],
                    J = Xm0("".concat(A).concat(Y));
                if (rEA.existsSync(J)) return ngA(J, Q)
            }
        }
        if (A.match(/\.ps1$/i)) {
            var X = oEA.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
                I = ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", A];
            return {
                cmd: X,
                args: I.concat(Q)
            }
        }
        if (A.match(/\.(bat|cmd)$/i)) {
            var X = oEA.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
                W = Vd9(["/C", A], Q, !0);
            return {
                cmd: X,
                args: W
            }
        }
        if (A.match(/\.(js)$/i)) {
            var X = process.execPath,
                K = [A];
            return {
                cmd: X,
                args: K.concat(Q)
            }
        }
        return {
            cmd: A,
            args: Q
        }
    }

    function A$1(A, Q, B) {
        var G = ngA(A, Q !== null && Q !== void 0 ? Q : []),
            Z = G.cmd,
            Y = G.args;
        if (!Im0) return sEA(Z, Y, Object.assign({}, B || {}, {
            detached: !0
        }));
        var J = [Z].concat(Y),
            X = oEA.join(__dirname, "..", "..", "vendor", "jobber", "Jobber.exe"),
            I = jO(jO({}, B !== null && B !== void 0 ? B : {}), {
                detached: !0,
                jobber: !0
            });
        return L3A("spawnDetached: ".concat(X, ", ").concat(J)), sEA(X, J, I)
    }

    function sEA(A, Q, B) {
        B = B !== null && B !== void 0 ? B : {};
        var G = new Mc.Observable(function(Z) {
            var {
                stdin: Y,
                jobber: J,
                split: X,
                encoding: I
            } = B, W = Kd9(B, ["stdin", "jobber", "split", "encoding"]), K = ngA(A, Q), V = K.cmd, H = K.args;
            L3A("spawning process: ".concat(V, " ").concat(H.join(), ", ").concat(JSON.stringify(W)));
            var D = (0, Dd9.spawn)(V, H, W),
                F = function(N) {
                    return function(M) {
                        if (M.length < 1) return;
                        if (B.echoOutput)(N === "stdout" ? process.stdout : process.stderr).write(M);
                        var R = "<< String sent back was too long >>";
                        try {
                            if (typeof M === "string") R = M.toString();
                            else R = M.toString(I || "utf8")
                        } catch (j) {
                            R = "<< Lost chunk of process output for ".concat(A, " - length was ").concat(M.length, ">>")
                        }
                        Z.next({
                            source: N,
                            text: R
                        })
                    }
                },
                E = new Mc.Subscription;
            if (B.stdin)
                if (D.stdin) E.add(B.stdin.subscribe({
                    next: function(N) {
                        return D.stdin.write(N)
                    },
                    error: Z.error.bind(Z),
                    complete: function() {
                        return D.stdin.end()
                    }
                }));
                else Z.error(Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
            var z = null,
                $ = null,
                L = !1;
            if (D.stdout) $ = new Mc.AsyncSubject, D.stdout.on("data", F("stdout")), D.stdout.on("close", function() {
                $.next(!0), $.complete()
            });
            else $ = (0, Mc.of)(!0);
            if (D.stderr) z = new Mc.AsyncSubject, D.stderr.on("data", F("stderr")), D.stderr.on("close", function() {
                z.next(!0), z.complete()
            });
            else z = (0, Mc.of)(!0);
            return D.on("error", function(N) {
                L = !0, Z.error(N)
            }), D.on("close", function(N) {
                L = !0;
                var M = (0, Mc.merge)($, z).pipe((0, Ym0.reduce)(function(R) {
                    return R
                }, !0));
                if (N === 0) M.subscribe(function() {
                    return Z.complete()
                });
                else M.subscribe(function() {
                    var R = Error("Failed with exit code: ".concat(N));
                    R.exitCode = N, R.code = N, Z.error(R)
                })
            }), E.add(new Mc.Subscription(function() {
                if (L) return;
                if (L3A("Killing process: ".concat(V, " ").concat(H.join())), B.jobber) Hd9.connect("\\\\.\\pipe\\jobber-".concat(D.pid)), setTimeout(function() {
                    return D.kill()
                }, 5000);
                else D.kill()
            })), E
        });
        return B.split ? G : G.pipe((0, Ym0.map)(function(Z) {
            return Z === null || Z === void 0 ? void 0 : Z.text
        }))
    }

    function Wm0(A) {
        return new Promise(function(Q, B) {
            var G = "";
            A.subscribe({
                next: function(Z) {
                    return G += Z
                },
                error: function(Z) {
                    var Y = Error("".concat(G, `
`).concat(Z.message));
                    if ("exitCode" in Z) Y.exitCode = Z.exitCode, Y.code = Z.exitCode;
                    B(Y)
                },
                complete: function() {
                    return Q(G)
                }
            })
        })
    }

    function Km0(A) {
        return new Promise(function(Q, B) {
            var G = "",
                Z = "";
            A.subscribe({
                next: function(Y) {
                    return Y.source === "stdout" ? G += Y.text : Z += Y.text
                },
                error: function(Y) {
                    var J = Error("".concat(G, `
`).concat(Y.message));
                    if ("exitCode" in Y) J.exitCode = Y.exitCode, J.code = Y.exitCode, J.stdout = G, J.stderr = Z;
                    B(J)
                },
                complete: function() {
                    return Q([G, Z])
                }
            })
        })
    }

    function Ed9(A, Q, B) {
        if (B === null || B === void 0 ? void 0 : B.split) return Km0(A$1(A, Q, jO(jO({}, B !== null && B !== void 0 ? B : {}), {
            split: !0
        })));
        else return Wm0(A$1(A, Q, jO(jO({}, B !== null && B !== void 0 ? B : {}), {
            split: !1
        })))
    }

    function zd9(A, Q, B) {
        if (B === null || B === void 0 ? void 0 : B.split) return Km0(sEA(A, Q, jO(jO({}, B !== null && B !== void 0 ? B : {}), {
            split: !0
        })));
        else return Wm0(sEA(A, Q, jO(jO({}, B !== null && B !== void 0 ? B : {}), {
            split: !1
        })))
    }
});
