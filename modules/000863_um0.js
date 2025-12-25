var um0 = U((DR7, gm0) => {
    var xd9 = hm0();
    gm0.exports = (A = "") => {
        let Q = A.match(xd9);
        if (!Q) return null;
        let [B, G] = Q[0].replace(/#! ?/, "").split(" "), Z = B.split("/").pop();
        if (Z === "env") return G;
        return G ? `${Z} ${G}` : Z
    }
});
