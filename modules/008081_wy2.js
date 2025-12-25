var wy2 = U((AkZ, Uy2) => {
    function nh5() {
        if (typeof process === "object" && typeof process.nextTick === "function") return process.nextTick;
        else if (typeof setImmediate === "function") return setImmediate;
        else return function(Q) {
            setTimeout(Q, 0)
        }
    }
    Uy2.exports = nh5()
});
