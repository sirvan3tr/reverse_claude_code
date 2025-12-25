var WWB = U((ZJG, IWB) => {
    var Et8 = YWB(),
        zt8 = typeof process === "object" && process && typeof process.cwd === "function" ? process.cwd() : ".",
        XWB = [].concat(LA("module").builtinModules, "bootstrap_node", "node").map((A) => new RegExp(`(?:\\((?:node:)?${A}(?:\\.js)?:\\d+:\\d+\\)$|^\\s*at (?:node:)?${A}(?:\\.js)?:\\d+:\\d+$)`));
    XWB.push(/\((?:node:)?internal\/[^:]+:\d+:\d+\)$/, /\s*at (?:node:)?internal\/[^:]+:\d+:\d+$/, /\/\.node-spawn-wrap-\w+-\w+\/node:\d+:\d+\)?$/);
    class wl1 {
        constructor(A) {
            if (A = {
                    ignoredPackages: [],
                    ...A
                }, "internals" in A === !1) A.internals = wl1.nodeInternals();
            if ("cwd" in A === !1) A.cwd = zt8;
            this._cwd = A.cwd.replace(/\\/g, "/"), this._internals = [].concat(A.internals, Ct8(A.ignoredPackages)), this._wrapCallSite = A.wrapCallSite || !1
        }
        static nodeInternals() {
            return [...XWB]
        }
        clean(A, Q = 0) {
            if (Q = " ".repeat(Q), !Array.isArray(A)) A = A.split(`
`);
            if (!/^\s*at /.test(A[0]) && /^\s*at /.test(A[1])) A = A.slice(1);
            let B = !1,
                G = null,
                Z = [];
            return A.forEach((Y) => {
                if (Y = Y.replace(/\\/g, "/"), this._internals.some((X) => X.test(Y))) return;
                let J = /^\s*at /.test(Y);
                if (B) Y = Y.trimEnd().replace(/^(\s+)at /, "$1");
                else if (Y = Y.trim(), J) Y = Y.slice(3);
                if (Y = Y.replace(`${this._cwd}/`, ""), Y)
                    if (J) {
                        if (G) Z.push(G), G = null;
                        Z.push(Y)
                    } else B = !0, G = Y
            }), Z.map((Y) => `${Q}${Y}
`).join("")
        }
        captureString(A, Q = this.captureString) {
            if (typeof A === "function") Q = A, A = 1 / 0;
            let {
                stackTraceLimit: B
            } = Error;
            if (A) Error.stackTraceLimit = A;
            let G = {};
            Error.captureStackTrace(G, Q);
            let {
                stack: Z
            } = G;
            return Error.stackTraceLimit = B, this.clean(Z)
        }
        capture(A, Q = this.capture) {
            if (typeof A === "function") Q = A, A = 1 / 0;
            let {
                prepareStackTrace: B,
                stackTraceLimit: G
            } = Error;
            if (Error.prepareStackTrace = (J, X) => {
                    if (this._wrapCallSite) return X.map(this._wrapCallSite);
                    return X
                }, A) Error.stackTraceLimit = A;
            let Z = {};
            Error.captureStackTrace(Z, Q);
            let {
                stack: Y
            } = Z;
            return Object.assign(Error, {
                prepareStackTrace: B,
                stackTraceLimit: G
            }), Y
        }
        at(A = this.at) {
            let [Q] = this.capture(1, A);
            if (!Q) return {};
            let B = {
                line: Q.getLineNumber(),
                column: Q.getColumnNumber()
            };
            if (JWB(B, Q.getFileName(), this._cwd), Q.isConstructor()) Object.defineProperty(B, "constructor", {
                value: !0,
                configurable: !0
            });
            if (Q.isEval()) B.evalOrigin = Q.getEvalOrigin();
            if (Q.isNative()) B.native = !0;
            let G;
            try {
                G = Q.getTypeName()
            } catch (J) {}
            if (G && G !== "Object" && G !== "[object Object]") B.type = G;
            let Z = Q.getFunctionName();
            if (Z) B.function = Z;
            let Y = Q.getMethodName();
            if (Y && Z !== Y) B.method = Y;
            return B
        }
        parseLine(A) {
            let Q = A && A.match($t8);
            if (!Q) return null;
            let B = Q[1] === "new",
                G = Q[2],
                Z = Q[3],
                Y = Q[4],
                J = Number(Q[5]),
                X = Number(Q[6]),
                I = Q[7],
                W = Q[8],
                K = Q[9],
                V = Q[10] === "native",
                H = Q[11] === ")",
                D, F = {};
            if (W) F.line = Number(W);
            if (K) F.column = Number(K);
            if (H && I) {
                let E = 0;
                for (let z = I.length - 1; z > 0; z--)
                    if (I.charAt(z) === ")") E++;
                    else if (I.charAt(z) === "(" && I.charAt(z - 1) === " ") {
                    if (E--, E === -1 && I.charAt(z - 1) === " ") {
                        let $ = I.slice(0, z - 1);
                        I = I.slice(z + 1), G += ` (${$}`;
                        break
                    }
                }
            }
            if (G) {
                let E = G.match(Ut8);
                if (E) G = E[1], D = E[2]
            }
            if (JWB(F, I, this._cwd), B) Object.defineProperty(F, "constructor", {
                value: !0,
                configurable: !0
            });
            if (Z) F.evalOrigin = Z, F.evalLine = J, F.evalColumn = X, F.evalFile = Y && Y.replace(/\\/g, "/");
            if (V) F.native = !0;
            if (G) F.function = G;
            if (D && G !== D) F.method = D;
            return F
        }
    }

    function JWB(A, Q, B) {
        if (Q) {
            if (Q = Q.replace(/\\/g, "/"), Q.startsWith(`${B}/`)) Q = Q.slice(B.length + 1);
            A.file = Q
        }
    }

    function Ct8(A) {
        if (A.length === 0) return [];
        let Q = A.map((B) => Et8(B));
        return new RegExp(`[/\\\\]node_modules[/\\\\](?:${Q.join("|")})[/\\\\][^:]+:\\d+:\\d+`)
    }
    var $t8 = new RegExp("^(?:\\s*at )?(?:(new) )?(?:(.*?) \\()?(?:eval at ([^ ]+) \\((.+?):(\\d+):(\\d+)\\), )?(?:(.+?):(\\d+):(\\d+)|(native))(\\)?)$"),
        Ut8 = /^(.*?) \[as (.*?)\]$/;
    IWB.exports = wl1
});
