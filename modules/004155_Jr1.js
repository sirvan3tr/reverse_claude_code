var Jr1 = U((KNG, EMB) => {
    function Yr1(A) {
        return A >= 48 && A <= 57
    }

    function FMB(A) {
        return A >= 65 && A <= 90 || A >= 97 && A <= 122
    }

    function VW3(A) {
        return FMB(A) || Yr1(A)
    }

    function HW3(A) {
        return Yr1(A) || A >= 65 && A <= 70 || A >= 97 && A <= 102
    }
    EMB.exports = {
        isASCIIDigit: Yr1,
        isASCIIAlpha: FMB,
        isASCIIAlphanumeric: VW3,
        isASCIIHex: HW3
    }
});
