function Kd5(A) {
    let Q = A.tool;
    if ("getPath" in Q && typeof Q.getPath === "function") try {
        return Q.getPath(A.input)
    } catch {
        return null
    }
    return null
}

