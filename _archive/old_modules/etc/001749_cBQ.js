var cBQ = () => {
        if (kQ() === "windows") {
            let A = Fq1();
            process.env.SHELL = A, k(`Using bash path: "${A}"`)
        }
    },
    Fq1, hx = (A) => {
        let Q = t6([A]);
        return umA(`cygpath -u ${Q}`, {
            shell: Fq1()
        }).toString().trim()
    },
    lBQ = (A) => {
        let Q = t6([A]);
        return umA(`cygpath -w ${Q}`, {
            shell: Fq1()
        }).toString().trim()
    };
