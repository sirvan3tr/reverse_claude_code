function tYA(A) {
    if (A instanceof NX) {
        let Q = {};
        for (let B in A.shape) {
            let G = A.shape[B];
            Q[B] = yN.create(tYA(G))
        }
        return new NX({
            ...A._def,
            shape: () => Q
        })
    } else if (A instanceof HT) return new HT({
        ...A._def,
        type: tYA(A.element)
    });
    else if (A instanceof yN) return yN.create(tYA(A.unwrap()));
    else if (A instanceof bg) return bg.create(tYA(A.unwrap()));
    else if (A instanceof Lv) return Lv.create(A.items.map((Q) => tYA(Q)));
    else return A
}

