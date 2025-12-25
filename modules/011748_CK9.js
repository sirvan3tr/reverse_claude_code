function CK9() {
    if (!b1().firstStartTime) {
        let Q = new Date().toISOString();
        d0((B) => ({
            ...B,
            firstStartTime: B.firstStartTime ?? Q
        }))
    }
}

