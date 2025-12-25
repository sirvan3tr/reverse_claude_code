var Gz0 = U((ucZ, sb2) => {
    var rb2 = pF(),
        Bc5 = {
            nextElementSibling: {
                get: function() {
                    if (this.parentNode) {
                        for (var A = this.nextSibling; A !== null; A = A.nextSibling)
                            if (A.nodeType === rb2.ELEMENT_NODE) return A
                    }
                    return null
                }
            },
            previousElementSibling: {
                get: function() {
                    if (this.parentNode) {
                        for (var A = this.previousSibling; A !== null; A = A.previousSibling)
                            if (A.nodeType === rb2.ELEMENT_NODE) return A
                    }
                    return null
                }
            }
        };
    sb2.exports = Bc5
});
