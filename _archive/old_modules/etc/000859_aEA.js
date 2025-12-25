var aEA = U((AR7, su0) => {
    su0.exports = (A, Q = process.argv) => {
        let B = A.startsWith("-") ? "" : A.length === 1 ? "-" : "--",
            G = Q.indexOf(B + A),
            Z = Q.indexOf("--");
        return G !== -1 && (Z === -1 || G < Z)
    }
});
