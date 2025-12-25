var oy0 = U((ny0) => {
    Object.defineProperty(ny0, "__esModule", {
        value: !0
    });
    ny0.schedulePromise = void 0;
    var nO9 = D8(),
        aO9 = Y3A(),
        oO9 = J3A();

    function rO9(A, Q) {
        return nO9.innerFrom(A).pipe(oO9.subscribeOn(Q), aO9.observeOn(Q))
    }
    ny0.schedulePromise = rO9
});
