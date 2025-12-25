function Se8(A) {
    let Q = XF.useRef(A);
    Q.current = A, XF.useEffect(() => () => {
        Q.current()
    }, [])
}

