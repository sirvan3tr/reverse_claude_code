async function vI9() {
    let A = await KHA();
    if (A.length === 0) return {
        availableEnvironments: [],
        selectedEnvironment: null,
        selectedEnvironmentSource: null
    };
    let B = zQ()?.remote?.defaultEnvironmentId,
        G = A[0],
        Z = null;
    if (B) {
        let Y = A.find((J) => J.environment_id === B);
        if (Y) {
            G = Y;
            for (let J = SN.length - 1; J >= 0; J--) {
                let X = SN[J];
                if (!X || X === "flagSettings") continue;
                if (gB(X)?.remote?.defaultEnvironmentId === B) {
                    Z = X;
                    break
                }
            }
        }
    }
    return {
        availableEnvironments: A,
        selectedEnvironment: G,
        selectedEnvironmentSource: Z
    }
}
