function xmB(A) {
    if (typeof A !== "string") return A;
    let Q = A.replace(/num_files="\d+"/g, 'num_files="[NUM]"').replace(/duration_ms="\d+"/g, 'duration_ms="[DURATION]"').replace(/cost_usd="\d+"/g, 'cost_usd="[COST]"').replace(/\//g, kmB.sep).replaceAll(vQ(), "[CONFIG_HOME]").replaceAll(t1(), "[CWD]").replace(/Available commands:.+/, "Available commands: [COMMANDS]");
    if (Q.includes("Files modified by user:")) return "Files modified by user: [FILES]";
    return Q
}

