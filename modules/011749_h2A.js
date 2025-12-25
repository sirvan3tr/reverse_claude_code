function h2A(A) {
    let Q = nQ();
    if (A === "ExperimentalUltraClaudeMd") return h2A("User");
    switch (A) {
        case "User":
            return V6A(vQ(), "CLAUDE.md");
        case "Local":
            return V6A(Q, "CLAUDE.local.md");
        case "Project":
            return V6A(Q, "CLAUDE.md");
        case "Managed":
            return V6A(BL(), "CLAUDE.md");
        case "ExperimentalUltraClaudeMd":
            return V6A(vQ(), "ULTRACLAUDE.md")
    }
}

