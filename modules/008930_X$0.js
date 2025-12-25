function X$0(A, Q) {
    for (let B = 0, G = J$0.length; B < G; B += 1) {
        let Z = J$0[B];
        if (Z.condition(A, Q)) return new Z(A, Q)
    }
    return new K$0(A, Q)
}

