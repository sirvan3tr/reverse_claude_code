var ApQ = U((B1G, edQ) => {
    var {
        kConnected: odQ,
        kSize: rdQ
    } = bJ();
    class sdQ {
        constructor(A) {
            this.value = A
        }
        deref() {
            return this.value[odQ] === 0 && this.value[rdQ] === 0 ? void 0 : this.value
        }
    }
    class tdQ {
        constructor(A) {
            this.finalizer = A
        }
        register(A, Q) {
            if (A.on) A.on("disconnect", () => {
                if (A[odQ] === 0 && A[rdQ] === 0) this.finalizer(Q)
            })
        }
        unregister(A) {}
    }
    edQ.exports = function() {
        if (process.env.NODE_V8_COVERAGE && process.version.startsWith("v18")) return process._rawDebug("Using compatibility WeakRef and FinalizationRegistry"), {
            WeakRef: sdQ,
            FinalizationRegistry: tdQ
        };
        return {
            WeakRef,
            FinalizationRegistry
        }
    }
});
