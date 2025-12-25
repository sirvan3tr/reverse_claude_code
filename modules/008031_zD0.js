var zD0 = U((hP2) => {
    Object.defineProperty(hP2, "__esModule", {
        value: !0
    });
    hP2.addInspectMethod = hP2.format = void 0;
    var bP2 = LA("util"),
        Zv5 = dJ1(),
        fP2 = bP2.inspect.custom || Symbol.for("nodejs.util.inspect.custom");
    hP2.format = bP2.format;

    function Yv5(A) {
        A[fP2] = Jv5
    }
    hP2.addInspectMethod = Yv5;

    function Jv5() {
        let A = {},
            Q = this;
        for (let B of Zv5.getDeepKeys(Q)) {
            let G = Q[B];
            A[B] = G
        }
        return delete A[fP2], A
    }
});
