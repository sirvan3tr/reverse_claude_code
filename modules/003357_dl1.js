var dl1, xe8 = (A, Q = {}) => {
        let {
            setRawMode: B,
            internal_exitOnCtrlC: G,
            internal_eventEmitter: Z
        } = xi(), Y = RKB(A);
        dl1.useEffect(() => {
            if (Q.isActive === !1) return;
            return B(!0), () => {
                B(!1)
            }
        }, [Q.isActive, B]), dl1.useEffect(() => {
            if (Q.isActive === !1) return;
            let J = (X) => {
                let {
                    input: I,
                    key: W
                } = X;
                if (!(I === "c" && W.ctrl) || !G) Y(I, W, X)
            };
            return Z?.on("input", J), () => {
                Z?.removeListener("input", J)
            }
        }, [Q.isActive, G, Z, Y])
    },
    x1;
