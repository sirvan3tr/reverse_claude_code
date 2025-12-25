var bQQ, fQQ, SQQ, QB4, xQQ, BB4, GB4, ZB4, yQQ, vQQ = (A, [Q, B]) => {
        return A.on("end", B).on("error", B), Q
    },
    JB4, XB4 = (A) => {
        return new Promise((Q, B) => {
            let G, Z, Y = (I, W) => {
                    if (Z) return;
                    Z = !0, G && G(I, W)
                },
                J = (I) => {
                    Y(I), Q(I)
                },
                X = (I) => {
                    Y(I, !0), B(I)
                };
            A(J, X, (I) => G = I).catch(X)
        })
    },
    IB4 = ({
        address: A,
        family: Q
    }) => {
        if (!o1.isString(A)) throw TypeError("address must be a string");
        return {
            address: A,
            family: Q || (A.indexOf(".") < 0 ? 6 : 4)
        }
    },
    kQQ = (A, Q) => IB4(o1.isObject(A) ? A : {
        address: A,
        family: Q
    }),
    gQQ;
