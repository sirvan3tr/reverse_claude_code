var ZQ7, r19 = (A, Q, B) => {
    let G, Z = ZQ7[A];
    if (typeof Z === "string") G = Z;
    else if (Q === 1) G = Z.one;
    else G = Z.other.replace("{{count}}", Q.toString());
    if (B?.addSuffix)
        if (B.comparison && B.comparison > 0) return "in " + G;
        else return G + " ago";
    return G
};
