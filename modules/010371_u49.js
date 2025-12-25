function u49(A) {
    let Q = typeof A === "string" ? A : Array.isArray(A) ? A.filter((B) => B.type === "text").map((B) => ("text" in B) ? B.text : "").join(`
`) : "Unknown error";
    return k$.createElement(C, {
        color: "error"
    }, Q)
}

