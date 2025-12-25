var E8Q = U((F8Q) => {
    Object.defineProperty(F8Q, "__esModule", {
        value: !0
    });
    var mK4 = xdA();

    function dK4(A, Q, B) {
        let G = mK4.getActiveTransaction();
        if (G) G.setMeasurement(A, Q, B)
    }
    F8Q.setMeasurement = dK4
});
