function sV(A, Q) {
    return typeof A === "object" && A !== null && "op" in A && A.op === Q
}

