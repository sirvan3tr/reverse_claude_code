var SC1 = U((ag0) => {
    Object.defineProperty(ag0, "__esModule", {
        value: !0
    });
    ag0.switchMapTo = void 0;
    var ng0 = C3A(),
        fv9 = vG();

    function hv9(A, Q) {
        return fv9.isFunction(Q) ? ng0.switchMap(function() {
            return A
        }, Q) : ng0.switchMap(function() {
            return A
        })
    }
    ag0.switchMapTo = hv9
});
