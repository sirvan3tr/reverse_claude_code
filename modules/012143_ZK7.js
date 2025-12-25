function ZK7(A) {
    let Q = PA1(A).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
    return GK7.isAbsolute(Q) && !Q.startsWith("//") ? "/" + Q : Q
}

