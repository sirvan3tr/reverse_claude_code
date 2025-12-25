function LH9() {
    let A = [],
        Q = RA1("projectSettings");
    if ($H9(Q)) A.push(".claude/settings.json");
    let B = RA1("localSettings");
    if ($H9(B)) A.push(".claude/settings.local.json");
    return A
}

