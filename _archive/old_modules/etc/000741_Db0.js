var Db0 = U((Vb0) => {
    Object.defineProperty(Vb0, "__esModule", {
        value: !0
    });
    Vb0.partition = void 0;
    var zj9 = zz1(),
        Wb0 = af(),
        Kb0 = D8();

    function Cj9(A, Q, B) {
        return [Wb0.filter(Q, B)(Kb0.innerFrom(A)), Wb0.filter(zj9.not(Q, B))(Kb0.innerFrom(A))]
    }
    Vb0.partition = Cj9
});
