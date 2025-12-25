function UYB(A) {
    if (A instanceof globalThis.Date) return A;
    else if (typeof A === "string") return new globalThis.Date(A);
    else return Go8(JNA.fromJSON(A))
}

