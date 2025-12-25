function NH9() {
    let A = [],
        Q = gB("projectSettings");
    if (CH9(Q)) A.push(".claude/settings.json");
    let B = gB("localSettings");
    if (CH9(B)) A.push(".claude/settings.local.json");
    return A
}

