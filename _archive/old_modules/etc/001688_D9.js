function D9() {
    switch (EBQ()) {
        case "local":
            return LB4;
        case "staging":
            return NB4 ?? FBQ;
        case "prod":
            return FBQ
    }
}
