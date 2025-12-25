var epB = (A, Q) => {
        R_A.init(A, Q), A.name = "ZodError", Object.defineProperties(A, {
            format: {
                value: (B) => j_A(A, B)
            },
            flatten: {
                value: (B) => __A(A, B)
            },
            addIssue: {
                value: (B) => A.issues.push(B)
            },
            addIssues: {
                value: (B) => A.issues.push(...B)
            },
            isEmpty: {
                get() {
                    return A.issues.length === 0
                }
            }
        })
    },
    $x3, NIA;
