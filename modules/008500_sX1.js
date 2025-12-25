var sX1 = U((bp5) => {
    bp5.isValidName = vp5;
    bp5.isValidQName = kp5;
    var jp5 = /^[_:A-Za-z][-.:\w]+$/,
        Tp5 = /^([_A-Za-z][-.\w]+|[_A-Za-z][-.\w]+:[_A-Za-z][-.\w]+)$/,
        JvA = "_A-Za-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�",
        XvA = "-._A-Za-z0-9·À-ÖØ-öø-˿̀-ͽͿ-῿‌‍‿⁀⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�",
        o9A = "[" + JvA + "][" + XvA + "]*",
        aE0 = JvA + ":",
        oE0 = XvA + ":",
        Pp5 = new RegExp("^[" + aE0 + "][" + oE0 + "]*$"),
        Sp5 = new RegExp("^(" + o9A + "|" + o9A + ":" + o9A + ")$"),
        yb2 = /[\uD800-\uDB7F\uDC00-\uDFFF]/,
        vb2 = /[\uD800-\uDB7F\uDC00-\uDFFF]/g,
        kb2 = /[\uD800-\uDB7F][\uDC00-\uDFFF]/g;
    JvA += "\uD800-\uDB7F\uDC00-\uDFFF";
    XvA += "\uD800-\uDB7F\uDC00-\uDFFF";
    o9A = "[" + JvA + "][" + XvA + "]*";
    aE0 = JvA + ":";
    oE0 = XvA + ":";
    var xp5 = new RegExp("^[" + aE0 + "][" + oE0 + "]*$"),
        yp5 = new RegExp("^(" + o9A + "|" + o9A + ":" + o9A + ")$");

    function vp5(A) {
        if (jp5.test(A)) return !0;
        if (Pp5.test(A)) return !0;
        if (!yb2.test(A)) return !1;
        if (!xp5.test(A)) return !1;
        var Q = A.match(vb2),
            B = A.match(kb2);
        return B !== null && 2 * B.length === Q.length
    }

    function kp5(A) {
        if (Tp5.test(A)) return !0;
        if (Sp5.test(A)) return !0;
        if (!yb2.test(A)) return !1;
        if (!yp5.test(A)) return !1;
        var Q = A.match(vb2),
            B = A.match(kb2);
        return B !== null && 2 * B.length === Q.length
    }
});
