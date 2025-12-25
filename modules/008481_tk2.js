var tk2 = O(() => {
    bA();
    Sm();
    rk2();
    i9();
    HQ();
    nyA();
    K2();
    c9A = l(JA(), 1), Wd5 = {
        getConfig: (A) => {
            let B = jA().existsSync(A.file_path) ? WF(A.file_path) : "";
            return PX1(A.file_path, B, A.content, !1)
        },
        applyChanges: (A, Q) => {
            let B = Q[0];
            if (B) return {
                ...A,
                content: B.new_string
            };
            return A
        }
    }
});

