function ae0(A) {
    if (A.state === "idle") return;
    if (A.errors++, A.errors > 3 || A.src && A.src.readyState === 2) {
        let Q = Math.pow(3, A.errors - 3) * (1000 + Math.random() * 1000);
        kU1(A), setTimeout(() => {
            if (["idle", "active"].includes(A.state)) return;
            bU1(A)
        }, Math.min(Q, 300000))
    }
}

