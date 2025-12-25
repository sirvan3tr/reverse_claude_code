function RY7(A) {
    let Q = [],
        B = BT(b1().theme),
        G = (z) => Iv(z, B.claude),
        Z = 18,
        Y = 40,
        J = 18,
        X = (z, $, L, N) => {
            let M = (z + ":").padEnd(18),
                R = M.length + $.length,
                j = Math.max(2, 40 - R),
                P = (L + ":").padEnd(18);
            return M + G($) + " ".repeat(j) + P + G(N)
        };
    if (A.dailyActivity.length > 0) Q.push(aO0(A.dailyActivity, {
        terminalWidth: 56
    })), Q.push("");
    let I = Object.entries(A.modelUsage).sort(([, z], [, $]) => $.inputTokens + $.outputTokens - (z.inputTokens + z.outputTokens)),
        W = I[0],
        K = I.reduce((z, [, $]) => z + $.inputTokens + $.outputTokens, 0);
    if (W) Q.push(X("Favorite model", wC(W[0]), "Total tokens", L3(K)));
    Q.push(""), Q.push(X("Sessions", L3(A.totalSessions), "Longest session", A.longestSession ? SH(A.longestSession.duration) : "N/A"));
    let V = `${A.streaks.currentStreak} ${A.streaks.currentStreak===1?"day":"days"}`,
        H = `${A.streaks.longestStreak} ${A.streaks.longestStreak===1?"day":"days"}`;
    Q.push(X("Current streak", V, "Longest streak", H));
    let D = `${A.activeDays}/${A.totalDays}`,
        F = A.peakActivityHour !== null ? `${A.peakActivityHour}:00-${A.peakActivityHour+1}:00` : "N/A";
    Q.push(X("Active days", D, "Peak hour", F)), Q.push("");
    let E = CW9(A, K);
    return Q.push(G(E)), Q.push(V1.gray(`Stats from the last ${A.totalDays} days`)), Q
}

