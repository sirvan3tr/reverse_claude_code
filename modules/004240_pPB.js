var pPB = U((mPB) => {
    Object.defineProperty(mPB, "__esModule", {
        value: !0
    });
    mPB.PluggableAuthHandler = void 0;
    var xz3 = PQ1(),
        n0A = At1(),
        yz3 = LA("child_process"),
        Qt1 = LA("fs");
    class Bt1 {
        constructor(A) {
            if (!A.command) throw Error("No command provided.");
            if (this.commandComponents = Bt1.parseCommand(A.command), this.timeoutMillis = A.timeoutMillis, !this.timeoutMillis) throw Error("No timeoutMillis provided.");
            this.outputFile = A.outputFile
        }
        retrieveResponseFromExecutable(A) {
            return new Promise((Q, B) => {
                let G = yz3.spawn(this.commandComponents[0], this.commandComponents.slice(1), {
                        env: {
                            ...process.env,
                            ...Object.fromEntries(A)
                        }
                    }),
                    Z = "";
                G.stdout.on("data", (J) => {
                    Z += J
                }), G.stderr.on("data", (J) => {
                    Z += J
                });
                let Y = setTimeout(() => {
                    return G.removeAllListeners(), G.kill(), B(Error("The executable failed to finish within the timeout specified."))
                }, this.timeoutMillis);
                G.on("close", (J) => {
                    if (clearTimeout(Y), J === 0) try {
                        let X = JSON.parse(Z),
                            I = new n0A.ExecutableResponse(X);
                        return Q(I)
                    } catch (X) {
                        if (X instanceof n0A.ExecutableResponseError) return B(X);
                        return B(new n0A.ExecutableResponseError(`The executable returned an invalid response: ${Z}`))
                    } else return B(new xz3.ExecutableError(Z, J.toString()))
                })
            })
        }
        async retrieveCachedResponse() {
            if (!this.outputFile || this.outputFile.length === 0) return;
            let A;
            try {
                A = await Qt1.promises.realpath(this.outputFile)
            } catch (B) {
                return
            }
            if (!(await Qt1.promises.lstat(A)).isFile()) return;
            let Q = await Qt1.promises.readFile(A, {
                encoding: "utf8"
            });
            if (Q === "") return;
            try {
                let B = JSON.parse(Q);
                if (new n0A.ExecutableResponse(B).isValid()) return new n0A.ExecutableResponse(B);
                return
            } catch (B) {
                if (B instanceof n0A.ExecutableResponseError) throw B;
                throw new n0A.ExecutableResponseError(`The output file contained an invalid response: ${Q}`)
            }
        }
        static parseCommand(A) {
            let Q = A.match(/(?:[^\s"]+|"[^"]*")+/g);
            if (!Q) throw Error(`Provided command: "${A}" could not be parsed.`);
            for (let B = 0; B < Q.length; B++)
                if (Q[B][0] === '"' && Q[B].slice(-1) === '"') Q[B] = Q[B].slice(1, -1);
            return Q
        }
    }
    mPB.PluggableAuthHandler = Bt1
});
