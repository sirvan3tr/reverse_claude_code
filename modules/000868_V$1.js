function V$1(A) {
    let Q = typeof A === "string" ? `
` : `
`.charCodeAt(),
        B = typeof A === "string" ? "\r" : "\r".charCodeAt();
    if (A[A.length - 1] === Q) A = A.slice(0, -1);
    if (A[A.length - 1] === B) A = A.slice(0, -1);
    return A
}

