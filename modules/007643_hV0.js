function hV0(A) {
    let [Q, B] = RM2.useState(0);
    return s7(() => {
        if (A === "tool-use") B(() => {
            let G = Date.now() / 1000;
            return (Math.sin(G * Math.PI) + 1) / 2
        });
        else B(0)
    }, 50), Q
}
