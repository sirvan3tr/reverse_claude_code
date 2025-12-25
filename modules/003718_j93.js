function j93() {
    if (!E8) return {};
    let A = E8.network.allowedDomains,
        Q = E8.network.deniedDomains;
    return {
        ...A.length > 0 && {
            allowedHosts: A
        },
        ...Q.length > 0 && {
            deniedHosts: Q
        }
    }
}

