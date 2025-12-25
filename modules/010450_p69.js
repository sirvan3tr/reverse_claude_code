function p69(A) {
    if (A === void 0 || A === null) return null;
    if (!A) return [];
    let Q = [];
    if (typeof A === "string") Q = [A];
    else if (Array.isArray(A)) Q = A.filter((G) => typeof G === "string");
    if (Q.length === 0) return [];
    let B = G4A(Q);
    if (B.includes("*")) return ["*"];
    return B
}

