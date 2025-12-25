function LWA(A, Q) {
    let G = A.slice(0, 2).map((J) => {
            let X = J.reason || J.error || "unknown error";
            return Q ? `${J.name} (${X})` : J.name
        }).join(Q ? "; " : ", "),
        Z = A.length - 2,
        Y = Z > 0 ? ` and ${Z} more` : "";
    return `${G}${Y}`
}

