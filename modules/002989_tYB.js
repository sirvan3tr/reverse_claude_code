var tYB, cp1, qo8 = (A) => {
        let Q = new sYB,
            B = new sYB;
        Q.write = (Z) => {
            A("stdout", Z)
        }, B.write = (Z) => {
            A("stderr", Z)
        };
        let G = new console.Console(Q, B);
        for (let Z of tYB) cp1[Z] = console[Z], console[Z] = G[Z];
        return () => {
            for (let Z of tYB) console[Z] = cp1[Z];
            cp1 = {}
        }
    },
    eYB;
