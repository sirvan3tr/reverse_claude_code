function UQ4(A, Q) {
    let B = o1.toCamelCase(" " + Q);
    ["get", "set", "has"].forEach((G) => {
        Object.defineProperty(A, G + B, {
            value: function(Z, Y, J) {
                return this[G].call(this, Q, Z, Y, J)
            },
            configurable: !0
        })
    })
}
