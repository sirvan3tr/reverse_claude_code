function mNA(A, Q, B) {
    if (!mtA(A, Q)) return;
    let G = hIB(A, Q);
    A.cells[G] = B;
    let Z = {
        ...Q,
        width: 1,
        height: 1
    };
    if (A.damage = A.damage ? uNA(A.damage, Z) : Z, B.width === 1) {
        let Y = {
            x: Q.x + 1,
            y: Q.y
        };
        if (mtA(A, Y)) {
            let J = hIB(A, Y);
            A.cells[J] = A.spacerCell
        }
    }
}

