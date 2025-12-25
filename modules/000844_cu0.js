var cu0 = U((du0) => {
    Object.defineProperty(du0, "__esModule", {
        value: !0
    });
    du0.partition = void 0;
    var Vg9 = zz1(),
        mu0 = af();

    function Hg9(A, Q) {
        return function(B) {
            return [mu0.filter(A, Q)(B), mu0.filter(Vg9.not(A, Q))(B)]
        }
    }
    du0.partition = Hg9
});
