var bS0 = U((vS0) => {
    Object.defineProperty(vS0, "__esModule", {
        value: !0
    });
    vS0.createNotification = vS0.nextNotification = vS0.errorNotification = vS0.COMPLETE_NOTIFICATION = void 0;
    vS0.COMPLETE_NOTIFICATION = function() {
        return WgA("C", void 0, void 0)
    }();

    function oq9(A) {
        return WgA("E", void 0, A)
    }
    vS0.errorNotification = oq9;

    function rq9(A) {
        return WgA("N", A, void 0)
    }
    vS0.nextNotification = rq9;

    function WgA(A, Q, B) {
        return {
            kind: A,
            value: Q,
            error: B
        }
    }
    vS0.createNotification = WgA
});
