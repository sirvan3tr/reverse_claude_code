var C09 = (A, Q) => {
        switch (A) {
            case "P":
                return Q.date({
                    width: "short"
                });
            case "PP":
                return Q.date({
                    width: "medium"
                });
            case "PPP":
                return Q.date({
                    width: "long"
                });
            case "PPPP":
            default:
                return Q.date({
                    width: "full"
                })
        }
    },
    $09 = (A, Q) => {
        switch (A) {
            case "p":
                return Q.time({
                    width: "short"
                });
            case "pp":
                return Q.time({
                    width: "medium"
                });
            case "ppp":
                return Q.time({
                    width: "long"
                });
            case "pppp":
            default:
                return Q.time({
                    width: "full"
                })
        }
    },
    PQ7 = (A, Q) => {
        let B = A.match(/(P+)(p+)?/) || [],
            G = B[1],
            Z = B[2];
        if (!Z) return C09(A, Q);
        let Y;
        switch (G) {
            case "P":
                Y = Q.dateTime({
                    width: "short"
                });
                break;
            case "PP":
                Y = Q.dateTime({
                    width: "medium"
                });
                break;
            case "PPP":
                Y = Q.dateTime({
                    width: "long"
                });
                break;
            case "PPPP":
            default:
                Y = Q.dateTime({
                    width: "full"
                });
                break
        }
        return Y.replace("{{date}}", C09(G, Q)).replace("{{time}}", $09(Z, Q))
    },
    U09;
