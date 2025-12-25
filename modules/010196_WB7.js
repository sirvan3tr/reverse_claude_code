async function WB7(A, Q) {
    try {
        let G = (await Xq0()).filter((Z) => Z.endsWith(`@${A}`));
        if (G.length > 0) {
            let Z = await Q99(G);
            if (Z.length > 0) k(`Installing ${Z.length} plugins from newly installed marketplace ${A}`), await G99(Z, Q)
        }
    } catch (B) {
        t(B instanceof Error ? B : Error(String(B)))
    }
}
