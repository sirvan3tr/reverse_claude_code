function m0Q(A) {
    let Q = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+",
        "%00": "\x00"
    };
    return encodeURIComponent(A).replace(/[!'()~]|%20|%00/g, function(G) {
        return Q[G]
    })
}

