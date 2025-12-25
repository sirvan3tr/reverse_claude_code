function cEB(A) {
    let Q = "[0-5]\\d";
    if (A.precision) Q = `${Q}\\.\\d{${A.precision}}`;
    else if (A.precision == null) Q = `${Q}(\\.\\d+)?`;
    let B = A.precision ? "+" : "?";
    return `([01]\\d|2[0-3]):[0-5]\\d(:${Q})${B}`
}

