var Pk0 = U((I3A) => {
    var U_9 = I3A && I3A.__read || function(A, Q) {
        var B = typeof Symbol === "function" && A[Symbol.iterator];
        if (!B) return A;
        var G = B.call(A),
            Z, Y = [],
            J;
        try {
            while ((Q === void 0 || Q-- > 0) && !(Z = G.next()).done) Y.push(Z.value)
        } catch (X) {
            J = {
                error: X
            }
        } finally {
            try {
                if (Z && !Z.done && (B = G.return)) B.call(G)
            } finally {
                if (J) throw J.error
            }
        }
        return Y
    };
    Object.defineProperty(I3A, "__esModule", {
        value: !0
    });
    I3A.fromEvent = void 0;
    var w_9 = D8(),
        q_9 = JZ(),
        N_9 = Px(),
        L_9 = CgA(),
        it = vG(),
        O_9 = Ic(),
        M_9 = ["addListener", "removeListener"],
        R_9 = ["addEventListener", "removeEventListener"],
        __9 = ["on", "off"];

    function Hz1(A, Q, B, G) {
        if (it.isFunction(B)) G = B, B = void 0;
        if (G) return Hz1(A, Q, B).pipe(O_9.mapOneOrManyArgs(G));
        var Z = U_9(P_9(A) ? R_9.map(function(X) {
                return function(I) {
                    return A[X](Q, I, B)
                }
            }) : j_9(A) ? M_9.map(Tk0(A, Q)) : T_9(A) ? __9.map(Tk0(A, Q)) : [], 2),
            Y = Z[0],
            J = Z[1];
        if (!Y) {
            if (L_9.isArrayLike(A)) return N_9.mergeMap(function(X) {
                return Hz1(X, Q, B)
            })(w_9.innerFrom(A))
        }
        if (!Y) throw TypeError("Invalid event target");
        return new q_9.Observable(function(X) {
            var I = function() {
                var W = [];
                for (var K = 0; K < arguments.length; K++) W[K] = arguments[K];
                return X.next(1 < W.length ? W : W[0])
            };
            return Y(I),
                function() {
                    return J(I)
                }
        })
    }
    I3A.fromEvent = Hz1;

    function Tk0(A, Q) {
        return function(B) {
            return function(G) {
                return A[B](Q, G)
            }
        }
    }

    function j_9(A) {
        return it.isFunction(A.addListener) && it.isFunction(A.removeListener)
    }

    function T_9(A) {
        return it.isFunction(A.on) && it.isFunction(A.off)
    }

    function P_9(A) {
        return it.isFunction(A.addEventListener) && it.isFunction(A.removeEventListener)
    }
});
