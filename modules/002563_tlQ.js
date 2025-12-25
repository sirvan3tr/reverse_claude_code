function tlQ(A) {
    switch (A) {
        case fJ().opus45:
            return "Opus 4.5";
        case fJ().opus41:
            return "Opus 4.1";
        case fJ().opus40:
            return "Opus 4";
        case fJ().sonnet45 + "[1m]":
            return "Sonnet 4.5 (1M context)";
        case fJ().sonnet45:
            return "Sonnet 4.5";
        case fJ().sonnet40:
            return "Sonnet 4";
        case fJ().sonnet40 + "[1m]":
            return "Sonnet 4 (1M context)";
        case fJ().sonnet37:
            return "Sonnet 3.7";
        case fJ().sonnet35:
            return "Sonnet 3.5";
        case fJ().haiku45:
            return "Haiku 4.5";
        case fJ().haiku35:
            return "Haiku 3.5";
        default:
            return null
    }
}

