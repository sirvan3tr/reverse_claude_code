function hZ2({
    pattern: A,
    path: Q,
    glob: B,
    type: G,
    output_mode: Z = "files_with_matches",
    head_limit: Y
}, {
    verbose: J
}) {
    if (!A) return null;
    let X = [`pattern: "${A}"`];
    if (Q) X.push(`path: "${J?Q:r3(Q)}"`);
    if (B) X.push(`glob: "${B}"`);
    if (G) X.push(`type: "${G}"`);
    if (Z !== "files_with_matches") X.push(`output_mode: "${Z}"`);
    if (Y !== void 0) X.push(`head_limit: ${Y}`);
    return X.join(", ")
}

