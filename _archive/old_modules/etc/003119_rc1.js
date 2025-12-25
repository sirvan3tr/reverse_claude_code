function rc1(A, Q = 1, B = {}) {
    let {
        indent: G = " ",
        includeEmptyLines: Z = !1
    } = B;
    if (typeof A !== "string") throw TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof A}\``);
    if (typeof Q !== "number") throw TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof Q}\``);
    if (Q < 0) throw RangeError(`Expected \`count\` to be at least 0, got \`${Q}\``);
    if (typeof G !== "string") throw TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof G}\``);
    if (Q === 0) return A;
    let Y = Z ? /^/gm : /^(?!\s*$)/gm;
    return A.replace(Y, G.repeat(Q))
}
