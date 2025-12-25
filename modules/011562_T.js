function T_(A) {
    return typeof A === "string" && !A.startsWith("!") && !A.startsWith("~") && !A.includes("$") && !A.includes("`") && !A.includes("*") && !A.includes("?") && !A.includes("[") && !A.includes("{")
}

