function cP3(A, Q) {
    return rN(A, {
        ...A._zod.def,
        get shape() {
            let B = {
                ...A._zod.def.shape,
                ...Q._zod.def.shape
            };
            return FQ0(this, "shape", B), B
        },
        catchall: Q._zod.def.catchall,
        checks: []
    })
}

