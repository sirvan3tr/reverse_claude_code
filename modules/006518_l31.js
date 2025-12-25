var l31 = U((W8Z, C22) => {
    function HQ5(A, {
        EOL: Q = `
`,
        finalEOL: B = !0,
        replacer: G = null,
        spaces: Z
    } = {}) {
        let Y = B ? Q : "";
        return JSON.stringify(A, G, Z).replace(/\n/g, Q) + Y
    }

    function DQ5(A) {
        if (Buffer.isBuffer(A)) A = A.toString("utf8");
        return A.replace(/^\uFEFF/, "")
    }
    C22.exports = {
        stringify: HQ5,
        stripBom: DQ5
    }
});
