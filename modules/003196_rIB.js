function rIB(A, Q, B) {
    A.txn((G) => {
        let Z = Q.width === 1 ? 2 : 1,
            Y = G.x >= A.viewportWidth ? Z - G.x : Z,
            J = G.x >= A.viewportWidth ? 1 : 0;
        return [B.length > 0 ? [{
            type: "style",
            codes: B
        }, {
            type: "stdout",
            content: Q.char
        }] : [{
            type: "stdout",
            content: Q.char
        }], {
            dx: Y,
            dy: J
        }]
    })
}

