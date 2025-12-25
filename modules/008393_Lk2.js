function Lk2(A) {
    let Q = A.length;
    if (Q <= VE0) return A.map((G) => `'${G}'`).join(", ");
    return `${A.slice(0,VE0).map((G)=>`'${G}'`).join(", ")}, and ${Q-VE0} more`
}

