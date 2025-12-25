function L3(A) {
    let Q = A >= 1000;
    return new Intl.NumberFormat("en", {
        notation: "compact",
        minimumFractionDigits: Q ? 1 : 0,
        maximumFractionDigits: 1
    }).format(A).toLowerCase()
}

