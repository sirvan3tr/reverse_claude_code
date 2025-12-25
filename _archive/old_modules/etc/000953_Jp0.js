function Jp0(A) {
    function Q(B, ...G) {
        if (!Array.isArray(B)) return Jp0({
            ...A,
            ...B
        });
        let [Z, ...Y] = v$1(B, G);
        return et(Z, Y, Gp0(A))
    }
    return Q.sync = (B, ...G) => {
        if (!Array.isArray(B)) throw TypeError("Please use $(options).sync`command` instead of $.sync(options)`command`.");
        let [Z, ...Y] = v$1(B, G);
        return R3A(Z, Y, Gp0(A))
    }, Q
}
