function Ge8(A) {
    if (A === "") return [];
    return A.split(/[;:]/).map((Q) => Q === "" ? 0 : parseInt(Q, 10))
}

