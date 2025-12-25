var NYQ = U((qYQ) => {
    Object.defineProperty(qYQ, "__esModule", {
        value: !0
    });
    var cpA = LA("fs"),
        EO1 = LA("path");

    function CM4(A) {
        let Q = EO1.resolve(A);
        if (!cpA.existsSync(Q)) throw Error(`Cannot read contents of ${Q}. Directory does not exist.`);
        if (!cpA.statSync(Q).isDirectory()) throw Error(`Cannot read contents of ${Q}, because it is not a directory.`);
        let B = (G) => {
            return cpA.readdirSync(G).reduce((Z, Y) => {
                let J = EO1.join(G, Y);
                if (cpA.statSync(J).isDirectory()) return Z.concat(B(J));
                return Z.push(J), Z
            }, [])
        };
        return B(Q).map((G) => EO1.relative(Q, G))
    }
    qYQ.deepReadDirSync = CM4
});
