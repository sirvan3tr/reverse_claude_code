function MH9() {
    let A = [],
        Q = gB("projectSettings");
    if (wH9(Q)) A.push(".claude/settings.json");
    let B = gB("localSettings");
    if (wH9(B)) A.push(".claude/settings.local.json");
    return A
}

