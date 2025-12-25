var OVQ = U((db4) => {
    var $$A = {
            REQUEST_ID: Symbol.for("_AWS_LAMBDA_REQUEST_ID"),
            X_RAY_TRACE_ID: Symbol.for("_AWS_LAMBDA_X_RAY_TRACE_ID"),
            TENANT_ID: Symbol.for("_AWS_LAMBDA_TENANT_ID")
        },
        gM1 = ["true", "1"].includes(process.env?.AWS_LAMBDA_NODEJS_NO_GLOBAL_AWSLAMBDA ?? "");
    if (!gM1) globalThis.awslambda = globalThis.awslambda || {};
    class ncA {
        static PROTECTED_KEYS = $$A;
        isProtectedKey(A) {
            return Object.values($$A).includes(A)
        }
        getRequestId() {
            return this.get($$A.REQUEST_ID) ?? "-"
        }
        getXRayTraceId() {
            return this.get($$A.X_RAY_TRACE_ID)
        }
        getTenantId() {
            return this.get($$A.TENANT_ID)
        }
    }
    class LVQ extends ncA {
        currentContext;
        getContext() {
            return this.currentContext
        }
        hasContext() {
            return this.currentContext !== void 0
        }
        get(A) {
            return this.currentContext?.[A]
        }
        set(A, Q) {
            if (this.isProtectedKey(A)) throw Error(`Cannot modify protected Lambda context field: ${String(A)}`);
            this.currentContext = this.currentContext || {}, this.currentContext[A] = Q
        }
        run(A, Q) {
            this.currentContext = A;
            try {
                return Q()
            } finally {
                this.currentContext = void 0
            }
        }
    }
    class mM1 extends ncA {
        als;
        static async create() {
            let A = new mM1,
                Q = await import("node:async_hooks");
            return A.als = new Q.AsyncLocalStorage, A
        }
        getContext() {
            return this.als.getStore()
        }
        hasContext() {
            return this.als.getStore() !== void 0
        }
        get(A) {
            return this.als.getStore()?.[A]
        }
        set(A, Q) {
            if (this.isProtectedKey(A)) throw Error(`Cannot modify protected Lambda context field: ${String(A)}`);
            let B = this.als.getStore();
            if (!B) throw Error("No context available");
            B[A] = Q
        }
        run(A, Q) {
            return this.als.run(A, Q)
        }
    }
    db4.InvokeStore = void 0;
    (function(A) {
        let Q = null;
        async function B() {
            if (!Q) Q = (async () => {
                let Z = "AWS_LAMBDA_MAX_CONCURRENCY" in process.env ? await mM1.create() : new LVQ;
                if (!gM1 && globalThis.awslambda?.InvokeStore) return globalThis.awslambda.InvokeStore;
                else if (!gM1 && globalThis.awslambda) return globalThis.awslambda.InvokeStore = Z, Z;
                else return Z
            })();
            return Q
        }
        A.getInstanceAsync = B, A._testing = process.env.AWS_LAMBDA_BENCHMARK_MODE === "1" ? {
            reset: () => {
                if (Q = null, globalThis.awslambda?.InvokeStore) delete globalThis.awslambda.InvokeStore;
                globalThis.awslambda = {}
            }
        } : void 0
    })(db4.InvokeStore || (db4.InvokeStore = {}));
    db4.InvokeStoreBase = ncA
});
