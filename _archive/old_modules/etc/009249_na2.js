var na2 = U((kb) => {
    var te5 = kb && kb.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        ee5 = kb && kb.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        AA7 = kb && kb.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) te5(Q, A, B)
            }
            return ee5(Q, A), Q
        };
    Object.defineProperty(kb, "__esModule", {
        value: !0
    });
    kb.fetch = void 0;
    var QA7 = async (...A) => {
        if (globalThis.fetch) return globalThis.fetch(...A);
        else if (typeof EdgeRuntime !== "string") return (await Promise.resolve().then(() => AA7(Tr1()))).default(...A);
        else throw Error("Invariant: an edge runtime that does not support fetch should not exist")
    };
    kb.fetch = QA7
});
