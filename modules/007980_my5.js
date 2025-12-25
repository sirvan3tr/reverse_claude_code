var my5 = (A, Q) => {
        switch (Q.$refStrategy) {
            case "root":
                return {
                    $ref: A.path.join("/")
                };
            case "relative":
                return {
                    $ref: dy5(Q.currentPath, A.path)
                };
            case "none":
            case "seen": {
                if (A.path.length < Q.currentPath.length && A.path.every((B, G) => Q.currentPath[G] === B)) return console.warn(`Recursive reference detected at ${Q.currentPath.join("/")}! Defaulting to any`), {};
                return Q.$refStrategy === "seen" ? {} : void 0
            }
        }
    },
    dy5 = (A, Q) => {
        let B = 0;
        for (; B < A.length && B < Q.length; B++)
            if (A[B] !== Q[B]) break;
        return [(A.length - B).toString(), ...Q.slice(B)].join("/")
    },
    py5 = (A, Q, B) => {
        if (A.description) {
            if (B.description = A.description, Q.markdownDescription) B.markdownDescription = A.description
        }
        return B
    };
