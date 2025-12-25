function Ev2(A) {
    if (A.length === 0) return "";
    return A.reduce((Q, B, G) => {
        if (typeof B === "number") return `${Q}[${B}]`;
        return G === 0 ? B : `${Q}.${B}`
    }, "")
}

