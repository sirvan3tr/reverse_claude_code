var VC1 = U((nh0) => {
    Object.defineProperty(nh0, "__esModule", {
        value: !0
    });
    nh0.publish = void 0;
    var Gy9 = cD(),
        Zy9 = nEA(),
        Yy9 = iEA();

    function Jy9(A) {
        return A ? function(Q) {
            return Yy9.connect(A)(Q)
        } : function(Q) {
            return Zy9.multicast(new Gy9.Subject)(Q)
        }
    }
    nh0.publish = Jy9
});
