function CS4() {
    if ("FORCE_COLOR" in ZI) {
        if (ZI.FORCE_COLOR === "true") return 1;
        if (ZI.FORCE_COLOR === "false") return 0;
        return ZI.FORCE_COLOR.length === 0 ? 1 : Math.min(Number.parseInt(ZI.FORCE_COLOR, 10), 3)
    }
}

