function HD0(A, Q) {
    return A.issues.map((B) => {
        let G = B.path.join("."),
            Z = B.message,
            Y, J, X, I;
        if (IP2(B)) J = B.options.map((K) => String(K)), I = B.received;
        else if (XP2(B)) X = String(B.expected), I = B.received;
        else if (JP2(B)) X = B.expected, I = B.received;
        else if (WP2(B)) X = String(B.minimum);
        else if (B.code === "custom" && "params" in B) I = B.params.received;
        let W = LT2({
            path: G,
            code: B.code,
            expected: X,
            received: I,
            enumValues: J,
            message: B.message,
            value: I
        });
        if (XP2(B)) Y = `"${B.expected}"`, Z = `"${B.received}" is not valid. Expected: ${Y}`;
        else if (IP2(B)) Y = J?.map((K) => `"${K}"`).join(", "), Z = `"${B.received}" is not valid. Expected one of: ${Y}`;
        else if (JP2(B))
            if (B.expected === "object" && B.received === "null" && G === "") Z = "Invalid or malformed JSON";
            else Z = `Expected ${B.expected}, but received ${B.received}`;
        else if (cy5(B)) {
            let K = B.keys.join(", ");
            Z = `Unrecognized field${B.keys.length>1?"s":""}: ${K}`
        } else if (WP2(B)) Z = `Number must be greater than or equal to ${B.minimum}`, Y = String(B.minimum);
        return {
            file: Q,
            path: G,
            message: Z,
            expected: Y,
            invalidValue: I,
            suggestion: W?.suggestion,
            docLink: W?.docLink
        }
    })
}

