function xQ(A) {
    let [Q, B] = CCB.useState({
        pending: !1,
        keyName: null
    }), G = _g((Y) => B({
        pending: Y,
        keyName: "Ctrl-C"
    }), A ? A : async () => {
        await j8(0)
    }), Z = _g((Y) => B({
        pending: Y,
        keyName: "Ctrl-D"
    }), A ? A : async () => {
        await j8(0)
    });
    return x1((Y, J) => {
        if (J.ctrl && Y === "c") G();
        if (J.ctrl && Y === "d") Z()
    }), Q
}
