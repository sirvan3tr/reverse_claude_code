var U$1 = O(() => {
    Ed0();
    E$1 = Symbol.for("signal-exit emitter"), z$1 = globalThis, Fp9 = Object.defineProperty.bind(Object);
    Cd0 = class Cd0 extends $$1 {
        onExit() {
            return () => {}
        }
        load() {}
        unload() {}
    };
    $d0 = class $d0 extends $$1 {
        #A = C$1.platform === "win32" ? "SIGINT" : "SIGHUP";
        #Q = new zd0;
        #B;
        #Z;
        #G;
        #X = {};
        #Y = !1;
        constructor(A) {
            super();
            this.#B = A, this.#X = {};
            for (let Q of tt) this.#X[Q] = () => {
                let B = this.#B.listeners(Q),
                    {
                        count: G
                    } = this.#Q,
                    Z = A;
                if (typeof Z.__signal_exit_emitter__ === "object" && typeof Z.__signal_exit_emitter__.count === "number") G += Z.__signal_exit_emitter__.count;
                if (B.length === G) {
                    this.unload();
                    let Y = this.#Q.emit("exit", null, Q),
                        J = Q === "SIGHUP" ? this.#A : Q;
                    if (!Y) A.kill(A.pid, J)
                }
            };
            this.#G = A.reallyExit, this.#Z = A.emit
        }
        onExit(A, Q) {
            if (!AuA(this.#B)) return () => {};
            if (this.#Y === !1) this.load();
            let B = Q?.alwaysLast ? "afterExit" : "exit";
            return this.#Q.on(B, A), () => {
                if (this.#Q.removeListener(B, A), this.#Q.listeners.exit.length === 0 && this.#Q.listeners.afterExit.length === 0) this.unload()
            }
        }
        load() {
            if (this.#Y) return;
            this.#Y = !0, this.#Q.count += 1;
            for (let A of tt) try {
                let Q = this.#X[A];
                if (Q) this.#B.on(A, Q)
            } catch (Q) {}
            this.#B.emit = (A, ...Q) => {
                return this.#V(A, ...Q)
            }, this.#B.reallyExit = (A) => {
                return this.#K(A)
            }
        }
        unload() {
            if (!this.#Y) return;
            this.#Y = !1, tt.forEach((A) => {
                let Q = this.#X[A];
                if (!Q) throw Error("Listener not defined for signal: " + A);
                try {
                    this.#B.removeListener(A, Q)
                } catch (B) {}
            }), this.#B.emit = this.#Z, this.#B.reallyExit = this.#G, this.#Q.count -= 1
        }
        #K(A) {
            if (!AuA(this.#B)) return 0;
            return this.#B.exitCode = A || 0, this.#Q.emit("exit", this.#B.exitCode, null), this.#G.call(this.#B, this.#B.exitCode)
        }
        #V(A, ...Q) {
            let B = this.#Z;
            if (A === "exit" && AuA(this.#B)) {
                if (typeof Q[0] === "number") this.#B.exitCode = Q[0];
                let G = B.call(this.#B, A, ...Q);
                return this.#Q.emit("exit", this.#B.exitCode, null), G
            } else return B.call(this.#B, A, ...Q)
        }
    };
    C$1 = globalThis.process, {
        onExit: QuA,
        load: lR7,
        unload: iR7
    } = Ep9(AuA(C$1) ? new $d0(C$1) : new Cd0)
});
