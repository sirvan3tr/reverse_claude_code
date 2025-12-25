function tLA(A, Q) {
    if (!A) return {
        resultType: "emptyPath"
    };
    let B = q4(A),
        G = jA();
    if (!G.existsSync(B)) return {
        resultType: "pathNotFound",
        directoryPath: A,
        absolutePath: B
    };
    if (!G.statSync(B).isDirectory()) return {
        resultType: "notADirectory",
        directoryPath: A,
        absolutePath: B
    };
    let Z = uHA(Q);
    for (let Y of Z)
        if (bm(B, Y)) return {
            resultType: "alreadyInWorkingDirectory",
            directoryPath: A,
            workingDir: Y
        };
    return {
        resultType: "success",
        absolutePath: B
    }
}

