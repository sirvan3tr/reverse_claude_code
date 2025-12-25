function OH9() {
    let A = [],
        Q = gB("projectSettings");
    if (UH9(Q)) A.push(".claude/settings.json");
    let B = gB("localSettings");
    if (UH9(B)) A.push(".claude/settings.local.json");
    return A
}

