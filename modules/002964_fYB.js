function fYB(A) {
    let Q = null,
        B = new rZA;
    A.on("data", (Z) => {
        if (Q) Q.write(Z);
        else B.append(Z)
    });
    let G = () => B.toString();
    return {
        get: G,
        asStream() {
            return Q = new Co8({
                highWaterMark: 10485760
            }), Q.write(G()), B.clear(), Q
        }
    }
}

