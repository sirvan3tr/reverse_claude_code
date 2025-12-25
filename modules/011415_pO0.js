async function pO0(A) {
    while (QD1) await QD1;
    let Q;
    QD1 = new Promise((B) => {
        Q = B
    });
    try {
        return await A()
    } finally {
        QD1 = null, Q?.()
    }
}

