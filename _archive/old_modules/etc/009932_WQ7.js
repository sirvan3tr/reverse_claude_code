var WQ7, KQ7, VQ7, HQ7, DQ7, FQ7, EQ7 = (A, Q) => {
        let B = Number(A),
            G = B % 100;
        if (G > 20 || G < 10) switch (G % 10) {
            case 1:
                return B + "st";
            case 2:
                return B + "nd";
            case 3:
                return B + "rd"
        }
        return B + "th"
    },
    B09;
