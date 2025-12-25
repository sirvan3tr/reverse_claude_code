var MbB = U((LbB) => {
    Object.defineProperty(LbB, "__esModule", {
        value: !0
    });
    LbB.default = void 0;
    var rq3 = sq3(SRA());

    function sq3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function tq3(A) {
        if (!(0, rq3.default)(A)) throw TypeError("Invalid UUID");
        return parseInt(A.substr(14, 1), 16)
    }
    var eq3 = tq3;
    LbB.default = eq3
});
