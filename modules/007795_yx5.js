function yx5(A, Q) {
    let B = qH0(Cx5(A)),
        G = [],
        Z = B;
    while (Z !== Q && Z !== vj2(Z).root) {
        if (Z.startsWith(Q)) G.push(Z);
        Z = qH0(Z)
    }
    G.reverse();
    let Y = [];
    Z = Q;
    while (Z !== vj2(Z).root) Y.push(Z), Z = qH0(Z);
    return Y.reverse(), {
        nestedDirs: G,
        cwdLevelDirs: Y
    }
}

