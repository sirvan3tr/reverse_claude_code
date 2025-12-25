function KKB(A) {
    switch (A.type) {
        case "named":
            return Ie8[A.name];
        case "indexed":
            return `ansi256(${A.index})`;
        case "rgb":
            return `rgb(${A.r},${A.g},${A.b})`;
        case "default":
            return
    }
}

