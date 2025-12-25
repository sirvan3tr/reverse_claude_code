function ly2(A, Q) {
    switch (A.name) {
        case DyA: {
            if (Q && typeof Q === "object" && "plan" in Q) {
                let {
                    plan: B,
                    ...G
                } = Q;
                return G
            }
            return Q
        }
        default:
            return Q
    }
}
