function $Y7({
    stats: A
}) {
    let Q = process.stdout.columns || 80,
        B = Object.entries(A.modelUsage).sort(([, J], [, X]) => X.inputTokens + X.outputTokens - (J.inputTokens + J.outputTokens)),
        G = B[0],
        Z = B.reduce((J, [, X]) => J + X.inputTokens + X.outputTokens, 0),
        Y = MB.useMemo(() => CW9(A, Z), [A, Z]);
    return MB.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, A.dailyActivity.length > 0 && MB.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, MB.default.createElement(_3, null, aO0(A.dailyActivity, {
        terminalWidth: Q
    }))), MB.default.createElement(T, {
        flexDirection: "row",
        gap: 4,
        marginBottom: 1
    }, MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, G && MB.default.createElement(C, {
        wrap: "truncate"
    }, "Favorite model:", " ", MB.default.createElement(C, {
        color: "claude",
        bold: !0
    }, wC(G[0])))), MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, MB.default.createElement(C, {
        wrap: "truncate"
    }, "Total tokens:", " ", MB.default.createElement(C, {
        color: "claude"
    }, L3(Z))))), MB.default.createElement(T, {
        flexDirection: "row",
        gap: 4
    }, MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, MB.default.createElement(C, {
        wrap: "truncate"
    }, "Sessions:", " ", MB.default.createElement(C, {
        color: "claude"
    }, L3(A.totalSessions)))), MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, A.longestSession && MB.default.createElement(C, {
        wrap: "truncate"
    }, "Longest session:", " ", MB.default.createElement(C, {
        color: "claude"
    }, SH(A.longestSession.duration))))), MB.default.createElement(T, {
        flexDirection: "row",
        gap: 4
    }, MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, MB.default.createElement(C, {
        wrap: "truncate"
    }, "Current streak:", " ", MB.default.createElement(C, {
        color: "claude",
        bold: !0
    }, A.streaks.currentStreak), " ", A.streaks.currentStreak === 1 ? "day" : "days")), MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, MB.default.createElement(C, {
        wrap: "truncate"
    }, "Longest streak:", " ", MB.default.createElement(C, {
        color: "claude",
        bold: !0
    }, A.streaks.longestStreak), " ", A.streaks.longestStreak === 1 ? "day" : "days"))), MB.default.createElement(T, {
        flexDirection: "row",
        gap: 4
    }, MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, MB.default.createElement(C, {
        wrap: "truncate"
    }, "Active days: ", MB.default.createElement(C, {
        color: "claude"
    }, A.activeDays), MB.default.createElement(C, {
        color: "subtle"
    }, "/", A.totalDays))), MB.default.createElement(T, {
        flexDirection: "column",
        width: 28
    }, A.peakActivityHour !== null && MB.default.createElement(C, {
        wrap: "truncate"
    }, "Peak hour:", " ", MB.default.createElement(C, {
        color: "claude"
    }, A.peakActivityHour, ":00-", A.peakActivityHour + 1, ":00")))), MB.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, MB.default.createElement(C, {
        color: "suggestion"
    }, Y), MB.default.createElement(C, {
        color: "subtle"
    }, "Stats from the last ", A.totalDays, " days")))
}

