function SDA() {
    let Q = zQ()?.outputStyle ?? qD;
    if (Q === qD) return "repl_main_thread";
    return Q in x4A ? `repl_main_thread:outputStyle:${Q}` : "repl_main_thread:outputStyle:custom"
}
