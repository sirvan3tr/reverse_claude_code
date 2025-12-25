var OL0 = U((G37) => {
    var NG9 = CL0(),
        t87 = [function() {}, function(A, Q, B, G) {
            if (G === Q.length) throw Error("Ran out of data");
            let Z = Q[G];
            A[B] = Z, A[B + 1] = Z, A[B + 2] = Z, A[B + 3] = 255
        }, function(A, Q, B, G) {
            if (G + 1 >= Q.length) throw Error("Ran out of data");
            let Z = Q[G];
            A[B] = Z, A[B + 1] = Z, A[B + 2] = Z, A[B + 3] = Q[G + 1]
        }, function(A, Q, B, G) {
            if (G + 2 >= Q.length) throw Error("Ran out of data");
            A[B] = Q[G], A[B + 1] = Q[G + 1], A[B + 2] = Q[G + 2], A[B + 3] = 255
        }, function(A, Q, B, G) {
            if (G + 3 >= Q.length) throw Error("Ran out of data");
            A[B] = Q[G], A[B + 1] = Q[G + 1], A[B + 2] = Q[G + 2], A[B + 3] = Q[G + 3]
        }],
        e87 = [function() {}, function(A, Q, B, G) {
            let Z = Q[0];
            A[B] = Z, A[B + 1] = Z, A[B + 2] = Z, A[B + 3] = G
        }, function(A, Q, B) {
            let G = Q[0];
            A[B] = G, A[B + 1] = G, A[B + 2] = G, A[B + 3] = Q[1]
        }, function(A, Q, B, G) {
            A[B] = Q[0], A[B + 1] = Q[1], A[B + 2] = Q[2], A[B + 3] = G
        }, function(A, Q, B) {
            A[B] = Q[0], A[B + 1] = Q[1], A[B + 2] = Q[2], A[B + 3] = Q[3]
        }];

    function A37(A, Q) {
        let B = [],
            G = 0;

        function Z() {
            if (G === A.length) throw Error("Ran out of data");
            let Y = A[G];
            G++;
            let J, X, I, W, K, V, H, D;
            switch (Q) {
                default:
                    throw Error("unrecognised depth");
                case 16:
                    H = A[G], G++, B.push((Y << 8) + H);
                    break;
                case 4:
                    H = Y & 15, D = Y >> 4, B.push(D, H);
                    break;
                case 2:
                    K = Y & 3, V = Y >> 2 & 3, H = Y >> 4 & 3, D = Y >> 6 & 3, B.push(D, H, V, K);
                    break;
                case 1:
                    J = Y & 1, X = Y >> 1 & 1, I = Y >> 2 & 1, W = Y >> 3 & 1, K = Y >> 4 & 1, V = Y >> 5 & 1, H = Y >> 6 & 1, D = Y >> 7 & 1, B.push(D, H, V, K, W, I, X, J);
                    break
            }
        }
        return {
            get: function(Y) {
                while (B.length < Y) Z();
                let J = B.slice(0, Y);
                return B = B.slice(Y), J
            },
            resetAfterLine: function() {
                B.length = 0
            },
            end: function() {
                if (G !== A.length) throw Error("extra data found")
            }
        }
    }

    function Q37(A, Q, B, G, Z, Y) {
        let {
            width: J,
            height: X,
            index: I
        } = A;
        for (let W = 0; W < X; W++)
            for (let K = 0; K < J; K++) {
                let V = B(K, W, I);
                t87[G](Q, Z, V, Y), Y += G
            }
        return Y
    }

    function B37(A, Q, B, G, Z, Y) {
        let {
            width: J,
            height: X,
            index: I
        } = A;
        for (let W = 0; W < X; W++) {
            for (let K = 0; K < J; K++) {
                let V = Z.get(G),
                    H = B(K, W, I);
                e87[G](Q, V, H, Y)
            }
            Z.resetAfterLine()
        }
    }
    G37.dataToBitMap = function(A, Q) {
        let {
            width: B,
            height: G,
            depth: Z,
            bpp: Y,
            interlace: J
        } = Q, X;
        if (Z !== 8) X = A37(A, Z);
        let I;
        if (Z <= 8) I = Buffer.alloc(B * G * 4);
        else I = new Uint16Array(B * G * 4);
        let W = Math.pow(2, Z) - 1,
            K = 0,
            V, H;
        if (J) V = NG9.getImagePasses(B, G), H = NG9.getInterlaceIterator(B, G);
        else {
            let D = 0;
            H = function() {
                let F = D;
                return D += 4, F
            }, V = [{
                width: B,
                height: G
            }]
        }
        for (let D = 0; D < V.length; D++)
            if (Z === 8) K = Q37(V[D], I, H, Y, A, K);
            else B37(V[D], I, H, Y, X, W);
        if (Z === 8) {
            if (K !== A.length) throw Error("extra data found")
        } else X.end();
        return I
    }
});
