function dH1(A) {
    if (A.source === "built-in") return "Built-in";
    if (A.source === "plugin") throw Error("Cannot get file path for plugin agents");
    let Q = mH1(A.source),
        B = A.filename || A.agentType;
    return nd(Q, `${B}.md`)
}

