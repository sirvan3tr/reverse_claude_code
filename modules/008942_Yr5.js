function Yr5(A) {
    let Q = A.userFacingName();
    if (A.type === "prompt") {
        if (A.source === "plugin" && A.pluginInfo?.repository) return `${Q}:${A.source}:${A.pluginInfo.repository}`;
        return `${Q}:${A.source}`
    }
    return `${Q}:${A.type}`
}

