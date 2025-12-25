async function N27(A, Q, B, G) {
    let Z = A.toLowerCase().split(/\s+/).filter((J) => J.length > 0);
    return (await Promise.all(Q.map(async (J) => {
        let X = J.name.toLowerCase().replace(/__/g, " "),
            W = (await l49(J.name, B)).toLowerCase(),
            K = 0;
        for (let V of Z) {
            if (X === V) K += 10;
            else if (X.includes(V)) K += 5;
            if (W.includes(V)) K += 2
        }
        return {
            name: J.name,
            score: K
        }
    }))).filter((J) => J.score > 0).sort((J, X) => X.score - J.score).slice(0, G).map((J) => J.name)
}
