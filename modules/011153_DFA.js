function DFA(A) {
    if (A === "all") return "Agents";
    if (A === "built-in") return "Built-in agents";
    if (A === "plugin") return "Plugin agents";
    return Ge(ci(A))
}
