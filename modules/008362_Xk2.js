function Xk2(A, Q, B) {
    if (A.length < 2 || A.length > 3) throw Error(`Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${A.length-1}.`);
    if (!A.every(YE0)) throw Error('Arguments to `#set!` predicate must be strings.".');
    if (!B[Q]) B[Q] = {};
    B[Q][A[1].value] = A[2]?.value ?? null
}

