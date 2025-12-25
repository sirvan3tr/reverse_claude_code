function U$0(A) {
    let Q = new Set;
    return A.forEach((B) => {
        let Z = TW.dirname(B);
        while (Z !== "." && Z !== TW.parse(Z).root) Q.add(Z), Z = TW.dirname(Z)
    }), [...Q].map((B) => B + TW.sep)
}
