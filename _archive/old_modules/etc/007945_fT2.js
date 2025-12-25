function fT2(A, Q) {
    let B = [i4(A.left._def, {
            ...Q,
            currentPath: [...Q.currentPath, "allOf", "0"]
        }), i4(A.right._def, {
            ...Q,
            currentPath: [...Q.currentPath, "allOf", "1"]
        })].filter((Y) => !!Y),
        G = Q.target === "jsonSchema2019-09" ? {
            unevaluatedProperties: !1
        } : void 0,
        Z = [];
    return B.forEach((Y) => {
        if (by5(Y)) {
            if (Z.push(...Y.allOf), Y.unevaluatedProperties === void 0) G = void 0
        } else {
            let J = Y;
            if ("additionalProperties" in Y && Y.additionalProperties === !1) {
                let {
                    additionalProperties: X,
                    ...I
                } = Y;
                J = I
            } else G = void 0;
            Z.push(J)
        }
    }), Z.length ? {
        allOf: Z,
        ...G
    } : void 0
}
