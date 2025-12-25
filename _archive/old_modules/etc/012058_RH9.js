function RH9() {
    let A = [],
        Q = gB("projectSettings");
    if (qH9(Q)) A.push(".claude/settings.json");
    let B = gB("localSettings");
    if (qH9(B)) A.push(".claude/settings.local.json");
    return A
}
