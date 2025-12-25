function El1(A, Q) {
    A.txn((B) => {
        let G = Q.x - B.x,
            Z = Q.y - B.y;
        if (B.x >= A.viewportWidth && Z <= 0) {
            let J = Z - 1;
            return [
                [{
                    type: "resolvePendingWrap"
                }, {
                    type: "carriageReturn"
                }, {
                    type: "cursorMove",
                    x: Q.x,
                    y: J
                }], {
                    dx: G,
                    dy: Z
                }
            ]
        }
        if (Z !== 0) return [
            [{
                type: "carriageReturn"
            }, {
                type: "cursorMove",
                x: Q.x,
                y: Z
            }], {
                dx: G,
                dy: Z
            }
        ];
        return [
            [{
                type: "cursorMove",
                x: G,
                y: Z
            }], {
                dx: G,
                dy: Z
            }
        ]
    })
}
