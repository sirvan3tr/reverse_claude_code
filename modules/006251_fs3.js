function fs3(A) {
    let Q = 0;
    for (let B of A) switch (B.type) {
        case "user":
            if (ks3(B)) Q++;
            break;
        case "assistant":
            if (bs3(B)) Q++;
            break;
        case "attachment":
        case "system":
        case "progress":
            break
    }
    return Q
}

