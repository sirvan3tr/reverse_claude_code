var oj0 = O(() => {
    nj0();
    Qw9 = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Bw9 = /\\(\\)?/g, Gw9 = ij0(function(A) {
        var Q = [];
        if (A.charCodeAt(0) === 46) Q.push("");
        return A.replace(Qw9, function(B, G, Z, Y) {
            Q.push(Z ? Y.replace(Bw9, "$1") : G || B)
        }), Q
    }), aj0 = Gw9
});

