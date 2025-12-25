function td(A) {
    let B = A.toISOString().split("T")[0];
    if (!B) throw Error("Invalid ISO date string");
    return B
}

