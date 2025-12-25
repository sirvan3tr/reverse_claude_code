var F$1 = () => {
        let A = Yd0();
        return [...Xd0, ...A].map(Zp9)
    },
    Zp9 = ({
        name: A,
        number: Q,
        description: B,
        action: G,
        forced: Z = !1,
        standard: Y
    }) => {
        let {
            signals: {
                [A]: J
            }
        } = Gp9, X = J !== void 0;
        return {
            name: A,
            number: X ? J : Q,
            description: B,
            supported: X,
            action: G,
            forced: Z,
            standard: Y
        }
    };
