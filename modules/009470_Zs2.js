function Zs2(A) {
    let B = A.filter(({
            isEnabled: Z
        }) => Z).sort((Z, Y) => Number(Z.isComplete) - Number(Y.isComplete)).map(({
            text: Z,
            isComplete: Y
        }) => {
            return {
                text: `${Y?`${G1.tick} `:""}${Z}`
            }
        }),
        G = t1() === N17() ? "Note: You have launched claude in your home directory. For the best experience, launch it in a project directory instead." : void 0;
    if (G) B.push({
        text: G
    });
    return {
        title: "Tips for getting started",
        lines: B
    }
}

