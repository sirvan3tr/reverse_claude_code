function nc2(A) {
    return typeof A === "object" && A !== null && "op" in A && Xs5.includes(A.op)
}

