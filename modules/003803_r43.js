function r43() {
    if (kQ() !== "linux") return [];
    try {
        let Q = zQ();
        if (!Q?.sandbox?.enabled) return [];
        let B = Q?.permissions || {},
            G = [],
            Z = (Y) => {
                let J = Y.replace(/\/\*\*$/, "");
                return /[*?[\]]/.test(J)
            };
        for (let Y of [...B.allow || [], ...B.deny || []]) {
            let J = vLA(Y);
            if ((J.toolName === j3 || J.toolName === T3) && J.ruleContent && Z(J.ruleContent)) G.push(Y)
        }
        return G
    } catch (Q) {
        return k(`Failed to get Linux glob pattern warnings: ${Q}`), []
    }
}

