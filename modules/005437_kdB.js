function kdB(A) {
    return typeof A.precision === "number" ? A.precision === -1 ? "(?:[01]\\d|2[0-3]):[0-5]\\d" : A.precision === 0 ? "(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d" : `(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d\\.\\d{${A.precision}}` : "(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?"
}

