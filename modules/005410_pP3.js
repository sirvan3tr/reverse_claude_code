function pP3(A, Q) {
    if (!KIA(Q)) throw Error("Invalid input to extend: expected a plain object");
    let B = {
        ...A._zod.def,
        get shape() {
            let G = {
                ...A._zod.def.shape,
                ...Q
            };
            return FQ0(this, "shape", G), G
        },
        checks: []
    };
    return rN(A, B)
}

