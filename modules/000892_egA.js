var egA, Dp9 = (A) => egA.some((Q) => A[Q] !== void 0),
    Dd0 = (A) => {
        if (!A) return;
        let {
            stdio: Q
        } = A;
        if (Q === void 0) return egA.map((G) => A[G]);
        if (Dp9(A)) throw Error(`It's not possible to provide \`stdio\` in combination with one of ${egA.map((G)=>`\`${G}\``).join(", ")}`);
        if (typeof Q === "string") return Q;
        if (!Array.isArray(Q)) throw TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof Q}\``);
        let B = Math.max(Q.length, egA.length);
        return Array.from({
            length: B
        }, (G, Z) => Q[Z])
    };
