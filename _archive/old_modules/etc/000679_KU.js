var KU = U((Ey0) => {
    Object.defineProperty(Ey0, "__esModule", {
        value: !0
    });
    Ey0.popNumber = Ey0.popScheduler = Ey0.popResultSelector = void 0;
    var eL9 = vG(),
        AO9 = mEA();

    function lE1(A) {
        return A[A.length - 1]
    }

    function QO9(A) {
        return eL9.isFunction(lE1(A)) ? A.pop() : void 0
    }
    Ey0.popResultSelector = QO9;

    function BO9(A) {
        return AO9.isScheduler(lE1(A)) ? A.pop() : void 0
    }
    Ey0.popScheduler = BO9;

    function GO9(A, Q) {
        return typeof lE1(A) === "number" ? A.pop() : Q
    }
    Ey0.popNumber = GO9
});
