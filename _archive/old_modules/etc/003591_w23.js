function w23(A, Q) {
    if (A == null) throw TypeError("anymatch: specify first argument");
    let G = $A1(A).map((Z) => $23(Z));
    if (Q == null) return (Z, Y) => {
        return OFB(G, Z, Y)
    };
    return OFB(G, Q)
}
