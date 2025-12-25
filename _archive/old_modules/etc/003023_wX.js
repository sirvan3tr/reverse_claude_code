function wX(A) {
    if (typeof A !== "string") throw TypeError(`Expected a \`string\`, got \`${typeof A}\``);
    return A.replace(To8, "")
}
