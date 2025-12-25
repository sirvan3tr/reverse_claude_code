function pT3(A) {
    if (typeof A !== "string") return A;
    return A.replaceAll("[NUM]", "1").replaceAll("[DURATION]", "100").replaceAll("[CONFIG_HOME]", vQ()).replaceAll("[CWD]", t1())
}
