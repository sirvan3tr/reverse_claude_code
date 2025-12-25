function s7(A, Q) {
    let B = XF.useRef(A);
    MKB(() => {
        B.current = A
    }, [A]), XF.useEffect(() => {
        if (Q === null) return;
        let G = setInterval(() => {
            B.current()
        }, Q);
        return () => {
            clearInterval(G)
        }
    }, [Q])
}

