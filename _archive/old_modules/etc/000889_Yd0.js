var Yd0 = () => {
        let A = D$1 - Jd0 + 1;
        return Array.from({
            length: A
        }, Bp9)
    },
    Bp9 = (A, Q) => ({
        name: `SIGRT${Q+1}`,
        number: Jd0 + Q,
        action: "terminate",
        description: "Application-specific signal (realtime)",
        standard: "posix"
    }),
    Jd0 = 34,
    D$1 = 64;
