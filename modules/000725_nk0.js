var nk0 = U((lk0) => {
    Object.defineProperty(lk0, "__esModule", {
        value: !0
    });
    lk0.merge = void 0;
    var o_9 = X3A(),
        r_9 = D8(),
        s_9 = Wj(),
        ck0 = KU(),
        t_9 = lf();

    function e_9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = ck0.popScheduler(A),
            G = ck0.popNumber(A, 1 / 0),
            Z = A;
        return !Z.length ? s_9.EMPTY : Z.length === 1 ? r_9.innerFrom(Z[0]) : o_9.mergeAll(G)(t_9.from(Z, B))
    }
    lk0.merge = e_9
});
