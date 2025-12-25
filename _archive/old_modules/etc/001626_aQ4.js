var aQ4 = (A, Q) => {
        return o1.isAsyncFn(A) ? function(...B) {
            let G = B.pop();
            A.apply(this, B).then((Z) => {
                try {
                    Q ? G(null, ...Q(Z)) : G(null, Z)
                } catch (Y) {
                    G(Y)
                }
            }, G)
        } : A
    },
    MQQ;
