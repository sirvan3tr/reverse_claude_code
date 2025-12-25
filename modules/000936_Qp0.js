var Qp0, XuA = (A, Q) => String(A).padStart(Q, "0"),
    Jc9 = () => {
        let A = new Date;
        return `${XuA(A.getHours(),2)}:${XuA(A.getMinutes(),2)}:${XuA(A.getSeconds(),2)}.${XuA(A.getMilliseconds(),3)}`
    },
    k$1 = (A, {
        verbose: Q
    }) => {
        if (!Q) return;
        Yc9.stderr.write(`[${Jc9()}] ${A}
`)
    };
