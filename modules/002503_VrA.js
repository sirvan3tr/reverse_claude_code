function VrA(A, Q = {}) {
    let {
        style: B = "narrow",
        numeric: G = "always",
        now: Z = new Date
    } = Q, Y = A.getTime() - Z.getTime(), J = Math.trunc(Y / 1000), X = [{
        unit: "year",
        seconds: 31536000,
        shortUnit: "y"
    }, {
        unit: "month",
        seconds: 2592000,
        shortUnit: "mo"
    }, {
        unit: "week",
        seconds: 604800,
        shortUnit: "w"
    }, {
        unit: "day",
        seconds: 86400,
        shortUnit: "d"
    }, {
        unit: "hour",
        seconds: 3600,
        shortUnit: "h"
    }, {
        unit: "minute",
        seconds: 60,
        shortUnit: "m"
    }, {
        unit: "second",
        seconds: 1,
        shortUnit: "s"
    }];
    for (let {
            unit: W,
            seconds: K,
            shortUnit: V
        }
        of X)
        if (Math.abs(J) >= K) {
            let H = Math.trunc(J / K);
            if (B === "narrow") return J < 0 ? `${Math.abs(H)}${V} ago` : `in ${H}${V}`;
            return new Intl.RelativeTimeFormat("en", {
                style: "long",
                numeric: G
            }).format(H, W)
        } if (B === "narrow") return J <= 0 ? "0s ago" : "in 0s";
    return new Intl.RelativeTimeFormat("en", {
        style: B,
        numeric: G
    }).format(0, "second")
}

