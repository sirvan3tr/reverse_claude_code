async function Ds5(A, Q, B, G) {
    let Z;
    if (A === "bash") Z = Vs5(Q, B);
    else if (A === "zsh") Z = Hs5(Q, B);
    else return [];
    return (await (await dW1(Z, G, Js5)).result).stdout.split(`
`).filter((X) => X.trim()).slice(0, j$0).map((X) => ({
        id: X,
        displayText: X,
        description: void 0,
        metadata: {
            completionType: B
        }
    }))
}
