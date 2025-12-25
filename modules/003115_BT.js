function BT(A) {
    switch (A) {
        case "light":
            return fs8;
        case "light-ansi":
            return hs8;
        case "dark-ansi":
            return gs8;
        case "light-daltonized":
            return us8;
        case "dark-daltonized":
            return ds8;
        default:
            return ms8
    }
}

