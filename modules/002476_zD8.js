function zD8(A) {
    switch (A.family) {
        case 0:
        case 4:
        case 6:
            return A.family;
        case "IPv6":
            return 6;
        case "IPv4":
        case void 0:
            return 4;
        default:
            throw Error(`Unsupported address family: ${A.family}`)
    }
}

