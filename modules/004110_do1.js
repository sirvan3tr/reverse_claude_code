var do1 = (A) => (do1 = Array.isArray, do1(A)),
    po1, IOB = (A) => {
        try {
            return JSON.parse(A)
        } catch (Q) {
            return
        }
    };
