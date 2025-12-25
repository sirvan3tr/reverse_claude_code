var RwQ = U((OwQ) => {
    Object.defineProperty(OwQ, "__esModule", {
        value: !0
    });
    OwQ.retryWrapper = void 0;
    var G46 = (A, Q, B) => {
        return async () => {
            for (let G = 0; G < Q; ++G) try {
                return await A()
            } catch (Z) {
                await new Promise((Y) => setTimeout(Y, B))
            }
            return await A()
        }
    };
    OwQ.retryWrapper = G46
});
