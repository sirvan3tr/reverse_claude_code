var z09 = O(() => {
    ew0();
    Aq0();
    zV1();
    Bq0();
    UV1();
    D09();
    fDA = {
        am: "am",
        pm: "pm",
        midnight: "midnight",
        noon: "noon",
        morning: "morning",
        afternoon: "afternoon",
        evening: "evening",
        night: "night"
    }, Gq0 = {
        G: function(A, Q, B) {
            let G = A.getFullYear() > 0 ? 1 : 0;
            switch (Q) {
                case "G":
                case "GG":
                case "GGG":
                    return B.era(G, {
                        width: "abbreviated"
                    });
                case "GGGGG":
                    return B.era(G, {
                        width: "narrow"
                    });
                case "GGGG":
                default:
                    return B.era(G, {
                        width: "wide"
                    })
            }
        },
        y: function(A, Q, B) {
            if (Q === "yo") {
                let G = A.getFullYear(),
                    Z = G > 0 ? G : 1 - G;
                return B.ordinalNumber(Z, {
                    unit: "year"
                })
            }
            return gd.y(A, Q)
        },
        Y: function(A, Q, B, G) {
            let Z = $V1(A, G),
                Y = Z > 0 ? Z : 1 - Z;
            if (Q === "YY") {
                let J = Y % 100;
                return ZG(J, 2)
            }
            if (Q === "Yo") return B.ordinalNumber(Y, {
                unit: "year"
            });
            return ZG(Y, Q.length)
        },
        R: function(A, Q) {
            let B = EV1(A);
            return ZG(B, Q.length)
        },
        u: function(A, Q) {
            let B = A.getFullYear();
            return ZG(B, Q.length)
        },
        Q: function(A, Q, B) {
            let G = Math.ceil((A.getMonth() + 1) / 3);
            switch (Q) {
                case "Q":
                    return String(G);
                case "QQ":
                    return ZG(G, 2);
                case "Qo":
                    return B.ordinalNumber(G, {
                        unit: "quarter"
                    });
                case "QQQ":
                    return B.quarter(G, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "QQQQQ":
                    return B.quarter(G, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "QQQQ":
                default:
                    return B.quarter(G, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        q: function(A, Q, B) {
            let G = Math.ceil((A.getMonth() + 1) / 3);
            switch (Q) {
                case "q":
                    return String(G);
                case "qq":
                    return ZG(G, 2);
                case "qo":
                    return B.ordinalNumber(G, {
                        unit: "quarter"
                    });
                case "qqq":
                    return B.quarter(G, {
                        width: "abbreviated",
                        context: "standalone"
                    });
                case "qqqqq":
                    return B.quarter(G, {
                        width: "narrow",
                        context: "standalone"
                    });
                case "qqqq":
                default:
                    return B.quarter(G, {
                        width: "wide",
                        context: "standalone"
                    })
            }
        },
        M: function(A, Q, B) {
            let G = A.getMonth();
            switch (Q) {
                case "M":
                case "MM":
                    return gd.M(A, Q);
                case "Mo":
                    return B.ordinalNumber(G + 1, {
                        unit: "month"
                    });
                case "MMM":
                    return B.month(G, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "MMMMM":
                    return B.month(G, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "MMMM":
                default:
                    return B.month(G, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        L: function(A, Q, B) {
            let G = A.getMonth();
            switch (Q) {
                case "L":
                    return String(G + 1);
                case "LL":
                    return ZG(G + 1, 2);
                case "Lo":
                    return B.ordinalNumber(G + 1, {
                        unit: "month"
                    });
                case "LLL":
                    return B.month(G, {
                        width: "abbreviated",
                        context: "standalone"
                    });
                case "LLLLL":
                    return B.month(G, {
                        width: "narrow",
                        context: "standalone"
                    });
                case "LLLL":
                default:
                    return B.month(G, {
                        width: "wide",
                        context: "standalone"
                    })
            }
        },
        w: function(A, Q, B, G) {
            let Z = H09(A, G);
            if (Q === "wo") return B.ordinalNumber(Z, {
                unit: "week"
            });
            return ZG(Z, Q.length)
        },
        I: function(A, Q, B) {
            let G = K09(A);
            if (Q === "Io") return B.ordinalNumber(G, {
                unit: "week"
            });
            return ZG(G, Q.length)
        },
        d: function(A, Q, B) {
            if (Q === "do") return B.ordinalNumber(A.getDate(), {
                unit: "date"
            });
            return gd.d(A, Q)
        },
        D: function(A, Q, B) {
            let G = W09(A);
            if (Q === "Do") return B.ordinalNumber(G, {
                unit: "dayOfYear"
            });
            return ZG(G, Q.length)
        },
        E: function(A, Q, B) {
            let G = A.getDay();
            switch (Q) {
                case "E":
                case "EE":
                case "EEE":
                    return B.day(G, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "EEEEE":
                    return B.day(G, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "EEEEEE":
                    return B.day(G, {
                        width: "short",
                        context: "formatting"
                    });
                case "EEEE":
                default:
                    return B.day(G, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        e: function(A, Q, B, G) {
            let Z = A.getDay(),
                Y = (Z - G.weekStartsOn + 8) % 7 || 7;
            switch (Q) {
                case "e":
                    return String(Y);
                case "ee":
                    return ZG(Y, 2);
                case "eo":
                    return B.ordinalNumber(Y, {
                        unit: "day"
                    });
                case "eee":
                    return B.day(Z, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "eeeee":
                    return B.day(Z, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "eeeeee":
                    return B.day(Z, {
                        width: "short",
                        context: "formatting"
                    });
                case "eeee":
                default:
                    return B.day(Z, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        c: function(A, Q, B, G) {
            let Z = A.getDay(),
                Y = (Z - G.weekStartsOn + 8) % 7 || 7;
            switch (Q) {
                case "c":
                    return String(Y);
                case "cc":
                    return ZG(Y, Q.length);
                case "co":
                    return B.ordinalNumber(Y, {
                        unit: "day"
                    });
                case "ccc":
                    return B.day(Z, {
                        width: "abbreviated",
                        context: "standalone"
                    });
                case "ccccc":
                    return B.day(Z, {
                        width: "narrow",
                        context: "standalone"
                    });
                case "cccccc":
                    return B.day(Z, {
                        width: "short",
                        context: "standalone"
                    });
                case "cccc":
                default:
                    return B.day(Z, {
                        width: "wide",
                        context: "standalone"
                    })
            }
        },
        i: function(A, Q, B) {
            let G = A.getDay(),
                Z = G === 0 ? 7 : G;
            switch (Q) {
                case "i":
                    return String(Z);
                case "ii":
                    return ZG(Z, Q.length);
                case "io":
                    return B.ordinalNumber(Z, {
                        unit: "day"
                    });
                case "iii":
                    return B.day(G, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "iiiii":
                    return B.day(G, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "iiiiii":
                    return B.day(G, {
                        width: "short",
                        context: "formatting"
                    });
                case "iiii":
                default:
                    return B.day(G, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        a: function(A, Q, B) {
            let Z = A.getHours() / 12 >= 1 ? "pm" : "am";
            switch (Q) {
                case "a":
                case "aa":
                    return B.dayPeriod(Z, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "aaa":
                    return B.dayPeriod(Z, {
                        width: "abbreviated",
                        context: "formatting"
                    }).toLowerCase();
                case "aaaaa":
                    return B.dayPeriod(Z, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "aaaa":
                default:
                    return B.dayPeriod(Z, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        b: function(A, Q, B) {
            let G = A.getHours(),
                Z;
            if (G === 12) Z = fDA.noon;
            else if (G === 0) Z = fDA.midnight;
            else Z = G / 12 >= 1 ? "pm" : "am";
            switch (Q) {
                case "b":
                case "bb":
                    return B.dayPeriod(Z, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "bbb":
                    return B.dayPeriod(Z, {
                        width: "abbreviated",
                        context: "formatting"
                    }).toLowerCase();
                case "bbbbb":
                    return B.dayPeriod(Z, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "bbbb":
                default:
                    return B.dayPeriod(Z, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        B: function(A, Q, B) {
            let G = A.getHours(),
                Z;
            if (G >= 17) Z = fDA.evening;
            else if (G >= 12) Z = fDA.afternoon;
            else if (G >= 4) Z = fDA.morning;
            else Z = fDA.night;
            switch (Q) {
                case "B":
                case "BB":
                case "BBB":
                    return B.dayPeriod(Z, {
                        width: "abbreviated",
                        context: "formatting"
                    });
                case "BBBBB":
                    return B.dayPeriod(Z, {
                        width: "narrow",
                        context: "formatting"
                    });
                case "BBBB":
                default:
                    return B.dayPeriod(Z, {
                        width: "wide",
                        context: "formatting"
                    })
            }
        },
        h: function(A, Q, B) {
            if (Q === "ho") {
                let G = A.getHours() % 12;
                if (G === 0) G = 12;
                return B.ordinalNumber(G, {
                    unit: "hour"
                })
            }
            return gd.h(A, Q)
        },
        H: function(A, Q, B) {
            if (Q === "Ho") return B.ordinalNumber(A.getHours(), {
                unit: "hour"
            });
            return gd.H(A, Q)
        },
        K: function(A, Q, B) {
            let G = A.getHours() % 12;
            if (Q === "Ko") return B.ordinalNumber(G, {
                unit: "hour"
            });
            return ZG(G, Q.length)
        },
        k: function(A, Q, B) {
            let G = A.getHours();
            if (G === 0) G = 24;
            if (Q === "ko") return B.ordinalNumber(G, {
                unit: "hour"
            });
            return ZG(G, Q.length)
        },
        m: function(A, Q, B) {
            if (Q === "mo") return B.ordinalNumber(A.getMinutes(), {
                unit: "minute"
            });
            return gd.m(A, Q)
        },
        s: function(A, Q, B) {
            if (Q === "so") return B.ordinalNumber(A.getSeconds(), {
                unit: "second"
            });
            return gd.s(A, Q)
        },
        S: function(A, Q) {
            return gd.S(A, Q)
        },
        X: function(A, Q, B) {
            let G = A.getTimezoneOffset();
            if (G === 0) return "Z";
            switch (Q) {
                case "X":
                    return E09(G);
                case "XXXX":
                case "XX":
                    return f4A(G);
                case "XXXXX":
                case "XXX":
                default:
                    return f4A(G, ":")
            }
        },
        x: function(A, Q, B) {
            let G = A.getTimezoneOffset();
            switch (Q) {
                case "x":
                    return E09(G);
                case "xxxx":
                case "xx":
                    return f4A(G);
                case "xxxxx":
                case "xxx":
                default:
                    return f4A(G, ":")
            }
        },
        O: function(A, Q, B) {
            let G = A.getTimezoneOffset();
            switch (Q) {
                case "O":
                case "OO":
                case "OOO":
                    return "GMT" + F09(G, ":");
                case "OOOO":
                default:
                    return "GMT" + f4A(G, ":")
            }
        },
        z: function(A, Q, B) {
            let G = A.getTimezoneOffset();
            switch (Q) {
                case "z":
                case "zz":
                case "zzz":
                    return "GMT" + F09(G, ":");
                case "zzzz":
                default:
                    return "GMT" + f4A(G, ":")
            }
        },
        t: function(A, Q, B) {
            let G = Math.trunc(+A / 1000);
            return ZG(G, Q.length)
        },
        T: function(A, Q, B) {
            return ZG(+A, Q.length)
        }
    }
});
