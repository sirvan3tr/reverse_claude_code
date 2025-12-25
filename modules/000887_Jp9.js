var Jp9 = () => {
        let A = F$1();
        return Object.fromEntries(A.map(Xp9))
    },
    Xp9 = ({
        name: A,
        number: Q,
        description: B,
        supported: G,
        action: Z,
        forced: Y,
        standard: J
    }) => [A, {
        name: A,
        number: Q,
        description: B,
        supported: G,
        action: Z,
        forced: Y,
        standard: J
    }],
    Kd0, Ip9 = () => {
        let A = F$1(),
            Q = D$1 + 1,
            B = Array.from({
                length: Q
            }, (G, Z) => Wp9(Z, A));
        return Object.assign({}, ...B)
    },
    Wp9 = (A, Q) => {
        let B = Kp9(A, Q);
        if (B === void 0) return {};
        let {
            name: G,
            description: Z,
            supported: Y,
            action: J,
            forced: X,
            standard: I
        } = B;
        return {
            [A]: {
                name: G,
                number: A,
                description: Z,
                supported: Y,
                action: J,
                forced: X,
                standard: I
            }
        }
    },
    Kp9 = (A, Q) => {
        let B = Q.find(({
            name: G
        }) => Yp9.signals[G] === A);
        if (B !== void 0) return B;
        return Q.find((G) => G.number === A)
    },
    fR7;
