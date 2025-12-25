async function g51(A, Q, B, G, Z) {
    let Y = jA(),
        J = Fk(Q, B);
    if (Y.existsSync(J) && !Y.isDirEmptySync(J)) return k(`Plugin ${Q} version ${B} already cached at ${J}`), J;
    if (Y.existsSync(J) && Y.isDirEmptySync(J)) k(`Removing empty cache directory for ${Q} at ${J}`), Y.rmdirSync(J);
    if (Y.mkdirSync(W82(J)), G && typeof G.source === "string" && Z) {
        let I = JZ0(Z, G.source);
        if (Y.existsSync(I)) k(`Copying source directory ${G.source} for plugin ${Q}`), qPA(I, J);
        else throw Error(`Plugin source directory not found: ${I} (from entry.source: ${G.source})`)
    } else k(`Copying plugin ${Q} to versioned cache (fallback to full copy)`), qPA(A, J);
    let X = H3(J, ".git");
    if (Y.existsSync(X)) Y.rmSync(X, {
        recursive: !0,
        force: !0
    });
    if (Y.isDirEmptySync(J)) throw Error(`Failed to copy plugin ${Q} to versioned cache: destination is empty after copy`);
    return k(`Successfully cached plugin ${Q} at ${J}`), J
}

