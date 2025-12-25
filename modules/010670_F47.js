function F47({
    value: A
}) {
    if (Array.isArray(A)) return r8.createElement(T, {
        flexWrap: "wrap",
        columnGap: 1,
        flexShrink: 99
    }, A.map((Q, B) => {
        return r8.createElement(C, {
            key: B
        }, Q, B < A.length - 1 ? "," : "")
    }));
    if (typeof A === "string") return r8.createElement(C, null, A);
    return A
}

