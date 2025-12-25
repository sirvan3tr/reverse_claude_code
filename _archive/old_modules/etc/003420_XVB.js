var XVB = U((aWG, JVB) => {
    var YVB = LA("fs"),
        XA3 = (A) => YVB.readFileSync(A, "utf-8"),
        IA3 = (A) => new Promise((Q, B) => {
            YVB.readFile(A, "utf-8", (G, Z) => {
                if (G) B(G);
                else Q(Z)
            })
        });
    JVB.exports = {
        LDD_PATH: "/usr/bin/ldd",
        readFileSync: XA3,
        readFile: IA3
    }
});
