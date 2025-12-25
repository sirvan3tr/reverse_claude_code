function Vc2(A) {
    let Q = null,
        B = null,
        G = null,
        Z = 1,
        Y = null;
    if (Pb(A) || _d(A)) G = A, Q = Gc2(A), B = Z$0(A);
    else {
        if (!Bc2.call(A, "name")) throw Error(xo5("name"));
        let J = A.name;
        if (G = J, Bc2.call(A, "weight")) {
            if (Z = A.weight, Z <= 0) throw Error(yo5(J))
        }
        Q = Gc2(J), B = Z$0(J), Y = A.getFn
    }
    return {
        path: Q,
        id: B,
        weight: Z,
        src: G,
        getFn: Y
    }
}

