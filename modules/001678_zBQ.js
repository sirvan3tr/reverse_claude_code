function zBQ() {
    switch (EBQ()) {
        case "local":
            return "-local-oauth";
        case "staging":
            return "-staging-oauth";
        case "prod":
            return ""
    }
}

