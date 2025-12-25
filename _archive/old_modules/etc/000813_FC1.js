var FC1 = U((Ag0) => {
    Object.defineProperty(Ag0, "__esModule", {
        value: !0
    });
    Ag0.publishReplay = void 0;
    var Dy9 = FgA(),
        Fy9 = nEA(),
        eh0 = vG();

    function Ey9(A, Q, B, G) {
        if (B && !eh0.isFunction(B)) G = B;
        var Z = eh0.isFunction(B) ? B : void 0;
        return function(Y) {
            return Fy9.multicast(new Dy9.ReplaySubject(A, Q, G), Z)(Y)
        }
    }
    Ag0.publishReplay = Ey9
});
