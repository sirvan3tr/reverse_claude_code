function FFB(A, Q = {}) {
    let B = Q.entryType || Q.type;
    if (B === "both") B = PN.FILE_DIR_TYPE;
    if (B) Q.type = B;
    if (!A) throw Error("readdirp: root argument is required. Usage: readdirp(root, options)");
    else if (typeof A !== "string") throw TypeError("readdirp: root argument must be a string. Usage: readdirp(root, options)");
    else if (B && !WFB.includes(B)) throw Error(`readdirp: Invalid type passed. Use one of ${WFB.join(", ")}`);
    return Q.root = A, new DFB(Q)
}
