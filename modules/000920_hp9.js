var hp9 = () => ({
        contents: "",
        textDecoder: new TextDecoder
    }),
    JuA = (A, {
        textDecoder: Q
    }) => Q.decode(A, {
        stream: !0
    }),
    gp9 = (A, {
        contents: Q
    }) => Q + A,
    up9 = (A, Q) => A.slice(0, Q),
    mp9 = ({
        textDecoder: A
    }) => {
        let Q = A.decode();
        return Q === "" ? void 0 : Q
    },
    dp9;
