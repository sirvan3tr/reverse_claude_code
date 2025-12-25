function kFB(A) {
    if (A === "") return [];
    let Q = A.split(",").map((G) => G.trim()),
        B = [];
    for (let G of Q) switch (G) {
        case "user":
            B.push("userSettings");
            break;
        case "project":
            B.push("projectSettings");
            break;
        case "local":
            B.push("localSettings");
            break;
        default:
            throw Error(`Invalid setting source: ${G}. Valid options are: user, project, local`)
    }
    return B
}

