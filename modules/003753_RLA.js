var RLA = (A) => {
        let {
            data: Q,
            path: B,
            errorMaps: G,
            issueData: Z
        } = A, Y = [...B, ...Z.path || []], J = {
            ...Z,
            path: Y
        };
        if (Z.message !== void 0) return {
            ...Z,
            path: Y,
            message: Z.message
        };
        let X = "",
            I = G.filter((W) => !!W).slice().reverse();
        for (let W of I) X = W(J, {
            data: Q,
            defaultError: X
        }).message;
        return {
            ...Z,
            path: Y,
            message: X
        }
    },
    u93, M4, C0A = (A) => ({
        status: "dirty",
        value: A
    }),
    sE = (A) => ({
        status: "valid",
        value: A
    }),
    mA1 = (A) => A.status === "aborted",
    dA1 = (A) => A.status === "dirty",
    ai = (A) => A.status === "valid",
    sYA = (A) => typeof Promise < "u" && A instanceof Promise;
