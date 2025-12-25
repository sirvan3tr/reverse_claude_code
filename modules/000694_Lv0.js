var Lv0 = U((qv0) => {
    Object.defineProperty(qv0, "__esModule", {
        value: !0
    });
    qv0.isObservable = void 0;
    var hM9 = JZ(),
        wv0 = vG();

    function gM9(A) {
        return !!A && (A instanceof hM9.Observable || wv0.isFunction(A.lift) && wv0.isFunction(A.subscribe))
    }
    qv0.isObservable = gM9
});
