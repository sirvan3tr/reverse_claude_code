function ip1() {
    if (tp1 = !1, tZA) {
        var A = Qv();
        ZJB = A;
        var Q = !0;
        try {
            A: {
                DNA = !1,
                FNA && (FNA = !1, GJB(ENA), ENA = -1),
                rp1 = !0;
                var B = lp1;
                try {
                    Q: {
                        QtA(A);
                        for (xM = Av(wg); xM !== null && !(xM.expirationTime > A && YJB());) {
                            var G = xM.callback;
                            if (typeof G === "function") {
                                xM.callback = null, lp1 = xM.priorityLevel;
                                var Z = G(xM.expirationTime <= A);
                                if (A = Qv(), typeof Z === "function") {
                                    xM.callback = Z, QtA(A), Q = !0;
                                    break Q
                                }
                                xM === Av(wg) && GtA(wg), QtA(A)
                            } else GtA(wg);
                            xM = Av(wg)
                        }
                        if (xM !== null) Q = !0;
                        else {
                            var Y = Av(wi);
                            Y !== null && Ac1(ep1, Y.startTime - A), Q = !1
                        }
                    }
                    break A
                }
                finally {
                    xM = null, lp1 = B, rp1 = !1
                }
                Q = void 0
            }
        }
        finally {
            Q ? sZA() : tZA = !1
        }
    }
}

