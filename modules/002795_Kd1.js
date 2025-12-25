var Kd1 = U((LAB) => {
    Object.defineProperty(LAB, "__esModule", {
        value: !0
    });
    LAB.defaultTextMapSetter = LAB.defaultTextMapGetter = void 0;
    LAB.defaultTextMapGetter = {
        get(A, Q) {
            if (A == null) return;
            return A[Q]
        },
        keys(A) {
            if (A == null) return [];
            return Object.keys(A)
        }
    };
    LAB.defaultTextMapSetter = {
        set(A, Q, B) {
            if (A == null) return;
            A[Q] = B
        }
    }
});
