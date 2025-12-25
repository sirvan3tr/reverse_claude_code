var cs8, ls8, bNA = (A, Q, B) => {
    if (!Q) return A;
    if (Q.startsWith("ansi:")) switch (Q.substring(5)) {
        case "black":
            return B === "foreground" ? V1.black(A) : V1.bgBlack(A);
        case "red":
            return B === "foreground" ? V1.red(A) : V1.bgRed(A);
        case "green":
            return B === "foreground" ? V1.green(A) : V1.bgGreen(A);
        case "yellow":
            return B === "foreground" ? V1.yellow(A) : V1.bgYellow(A);
        case "blue":
            return B === "foreground" ? V1.blue(A) : V1.bgBlue(A);
        case "magenta":
            return B === "foreground" ? V1.magenta(A) : V1.bgMagenta(A);
        case "cyan":
            return B === "foreground" ? V1.cyan(A) : V1.bgCyan(A);
        case "white":
            return B === "foreground" ? V1.white(A) : V1.bgWhite(A);
        case "blackBright":
            return B === "foreground" ? V1.blackBright(A) : V1.bgBlackBright(A);
        case "redBright":
            return B === "foreground" ? V1.redBright(A) : V1.bgRedBright(A);
        case "greenBright":
            return B === "foreground" ? V1.greenBright(A) : V1.bgGreenBright(A);
        case "yellowBright":
            return B === "foreground" ? V1.yellowBright(A) : V1.bgYellowBright(A);
        case "blueBright":
            return B === "foreground" ? V1.blueBright(A) : V1.bgBlueBright(A);
        case "magentaBright":
            return B === "foreground" ? V1.magentaBright(A) : V1.bgMagentaBright(A);
        case "cyanBright":
            return B === "foreground" ? V1.cyanBright(A) : V1.bgCyanBright(A);
        case "whiteBright":
            return B === "foreground" ? V1.whiteBright(A) : V1.bgWhiteBright(A)
    }
    if (Q.startsWith("#")) return B === "foreground" ? V1.hex(Q)(A) : V1.bgHex(Q)(A);
    if (Q.startsWith("ansi256")) {
        let G = ls8.exec(Q);
        if (!G) return A;
        let Z = Number(G[1]);
        return B === "foreground" ? V1.ansi256(Z)(A) : V1.bgAnsi256(Z)(A)
    }
    if (Q.startsWith("rgb")) {
        let G = cs8.exec(Q);
        if (!G) return A;
        let Z = Number(G[1]),
            Y = Number(G[2]),
            J = Number(G[3]);
        return B === "foreground" ? V1.rgb(Z, Y, J)(A) : V1.bgRgb(Z, Y, J)(A)
    }
    return A
};
