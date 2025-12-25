var CL0 = U((p87) => {
    var Ms = [{
        x: [0],
        y: [0]
    }, {
        x: [4],
        y: [0]
    }, {
        x: [0, 4],
        y: [4]
    }, {
        x: [2, 6],
        y: [0, 4]
    }, {
        x: [0, 2, 4, 6],
        y: [2, 6]
    }, {
        x: [1, 3, 5, 7],
        y: [0, 2, 4, 6]
    }, {
        x: [0, 1, 2, 3, 4, 5, 6, 7],
        y: [1, 3, 5, 7]
    }];
    p87.getImagePasses = function(A, Q) {
        let B = [],
            G = A % 8,
            Z = Q % 8,
            Y = (A - G) / 8,
            J = (Q - Z) / 8;
        for (let X = 0; X < Ms.length; X++) {
            let I = Ms[X],
                W = Y * I.x.length,
                K = J * I.y.length;
            for (let V = 0; V < I.x.length; V++)
                if (I.x[V] < G) W++;
                else break;
            for (let V = 0; V < I.y.length; V++)
                if (I.y[V] < Z) K++;
                else break;
            if (W > 0 && K > 0) B.push({
                width: W,
                height: K,
                index: X
            })
        }
        return B
    };
    p87.getInterlaceIterator = function(A) {
        return function(Q, B, G) {
            let Z = Q % Ms[G].x.length,
                Y = (Q - Z) / Ms[G].x.length * 8 + Ms[G].x[Z],
                J = B % Ms[G].y.length,
                X = (B - J) / Ms[G].y.length * 8 + Ms[G].y[J];
            return Y * 4 + X * A * 4
        }
    }
});
