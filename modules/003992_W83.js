function W83(A) {
    if (typeof A !== "object" || A === null) return "";
    return `; props: [${Object.getOwnPropertyNames(A).map((B)=>`"${B}"`).join(", ")}]`
}
