var c02 = O(() => {
    o2();
    mZ();
    wI();
    d02();
    $31 = m.string().superRefine((A, Q) => {
        let B = de3(A);
        if (!B.valid) {
            let G = B.error;
            if (B.suggestion) G += `. ${B.suggestion}`;
            if (B.examples && B.examples.length > 0) G += `. Examples: ${B.examples.join(", ")}`;
            Q.addIssue({
                code: m.ZodIssueCode.custom,
                message: G,
                params: {
                    received: A
                }
            })
        }
    })
});

