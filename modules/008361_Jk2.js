function Jk2(A, Q, B, G, Z) {
    if (A.length < 2 || A.length > 3) throw Error(`Wrong number of arguments to \`#${B}\` predicate. Expected 1 or 2. Got ${A.length-1}.`);
    if (!A.every(YE0)) throw Error(`Arguments to \`#${B}\` predicate must be strings.".`);
    let Y = B === "is?" ? G : Z;
    if (!Y[Q]) Y[Q] = {};
    Y[Q][A[1].value] = A[2]?.value ?? null
}

