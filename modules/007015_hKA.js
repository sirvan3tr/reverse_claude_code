function hKA() {
    let [A, Q] = v71.useState({
        ...iR
    });
    return v71.useEffect(() => {
        let B = (G) => {
            Q({
                ...G
            })
        };
        return uY0.add(B), () => {
            uY0.delete(B)
        }
    }, []), A
}

