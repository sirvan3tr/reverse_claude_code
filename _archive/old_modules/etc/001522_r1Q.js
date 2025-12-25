var r1Q = U((Ff7, o1Q) => {
    var a1Q = typeof Symbol < "u" && Symbol,
        o14 = Bw1();
    o1Q.exports = function() {
        if (typeof a1Q !== "function") return !1;
        if (typeof Symbol !== "function") return !1;
        if (typeof a1Q("foo") !== "symbol") return !1;
        if (typeof Symbol("bar") !== "symbol") return !1;
        return o14()
    }
});
