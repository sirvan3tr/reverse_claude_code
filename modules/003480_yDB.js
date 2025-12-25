function yDB(A) {
    if (process.platform === "win32") return A;
    let B = "__DOUBLE_BACKSLASH__";
    return A.replace(/\\\\/g, B).replace(/\\(.)/g, "$1").replace(new RegExp(B, "g"), "\\")
}

