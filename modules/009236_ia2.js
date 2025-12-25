var ia2 = U((ca2) => {
    Object.defineProperty(ca2, "__esModule", {
        value: !0
    });
    ca2.abortSignalAfterTimeout = ca2.AbortSignal = void 0;
    var ae5 = UDA(),
        oe5 = CU0();
    class $U0 {
        constructor() {
            this.onabort = null, this.aborted = !1, this.eventEmitter = new ae5.Emitter
        }
        toString() {
            return "[object AbortSignal]"
        }
        get[Symbol.toStringTag]() {
            return "AbortSignal"
        }
        removeEventListener(...A) {
            this.eventEmitter.off(...A)
        }
        addEventListener(...A) {
            this.eventEmitter.on(...A)
        }
        dispatchEvent(A) {
            let Q = {
                    type: A,
                    target: this
                },
                B = `on${A}`;
            if (typeof this[B] === "function") this[B](Q);
            this.eventEmitter.emit(A, Q)
        }
    }
    ca2.AbortSignal = $U0;
    class pa2 {
        constructor() {
            this.signal = new $U0
        }
        abort() {
            if (this.signal.aborted) return;
            this.signal.aborted = !0, this.signal.dispatchEvent("abort")
        }
        toString() {
            return "[object AbortController]"
        }
        get[Symbol.toStringTag]() {
            return "AbortController"
        }
    }
    var re5 = (A) => {
        if ((0, oe5.detectRuntime)() === "cloudflare-worker") return [];
        let Q = new(globalThis.AbortController || pa2),
            B = setTimeout(() => {
                Q.abort()
            }, A);
        return B?.unref?.(), [Q.signal, B]
    };
    ca2.abortSignalAfterTimeout = re5
});
