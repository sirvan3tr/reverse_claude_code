function Oj2(A) {
    if (A.type === "local_bash") {
        let Q = A;
        return {
            ...Q,
            lastReportedStdoutLines: Q.stdoutLineCount,
            lastReportedStderrLines: Q.stderrLineCount
        }
    }
    if (A.type === "local_agent") {
        let Q = A;
        return {
            ...Q,
            lastReportedToolCount: Q.progress?.toolUseCount ?? 0,
            lastReportedTokenCount: Q.progress?.tokenCount ?? 0
        }
    }
    return A
}

