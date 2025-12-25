function Ql2(A) {
    let Q = "plugin" in A ? A.plugin : "no-plugin";
    return `${A.type}:${A.source}:${Q}`
}

