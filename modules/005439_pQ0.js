function pQ0(A) {
    let Q = kdB({
            precision: A.precision
        }),
        B = ["Z"];
    if (A.local) B.push("");
    if (A.offset) B.push("([+-]\\d{2}:\\d{2})");
    let G = `${Q}(?:${B.join("|")})`;
    return new RegExp(`^${vdB}T(?:${G})$`)
}
