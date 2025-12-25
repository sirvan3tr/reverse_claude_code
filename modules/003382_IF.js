var IF, de8 = (A, Q) => {
        switch (Q.type) {
            case "focus-next-option": {
                if (A.focusedValue === void 0) return A;
                let B = A.optionMap.get(A.focusedValue);
                if (!B) return A;
                let G = B.next || A.optionMap.first;
                if (!G) return A;
                if (!B.next && G === A.optionMap.first) return {
                    ...A,
                    focusedValue: G.value,
                    visibleFromIndex: 0,
                    visibleToIndex: A.visibleOptionCount
                };
                if (!(G.index >= A.visibleToIndex)) return {
                    ...A,
                    focusedValue: G.value
                };
                let Y = Math.min(A.optionMap.size, A.visibleToIndex + 1),
                    J = Y - A.visibleOptionCount;
                return {
                    ...A,
                    focusedValue: G.value,
                    visibleFromIndex: J,
                    visibleToIndex: Y
                }
            }
            case "focus-previous-option": {
                if (A.focusedValue === void 0) return A;
                let B = A.optionMap.get(A.focusedValue);
                if (!B) return A;
                let G = B.previous || A.optionMap.last;
                if (!G) return A;
                if (!B.previous && G === A.optionMap.last) {
                    let X = A.optionMap.size,
                        I = Math.max(0, X - A.visibleOptionCount);
                    return {
                        ...A,
                        focusedValue: G.value,
                        visibleFromIndex: I,
                        visibleToIndex: X
                    }
                }
                if (!(G.index <= A.visibleFromIndex)) return {
                    ...A,
                    focusedValue: G.value
                };
                let Y = Math.max(0, A.visibleFromIndex - 1),
                    J = Y + A.visibleOptionCount;
                return {
                    ...A,
                    focusedValue: G.value,
                    visibleFromIndex: Y,
                    visibleToIndex: J
                }
            }
            case "focus-next-page": {
                if (A.focusedValue === void 0) return A;
                let B = A.optionMap.get(A.focusedValue);
                if (!B) return A;
                let G = Math.min(A.optionMap.size - 1, B.index + A.visibleOptionCount),
                    Z = A.optionMap.first;
                while (Z && Z.index < G)
                    if (Z.next) Z = Z.next;
                    else break;
                if (!Z) return A;
                let Y = Math.min(A.optionMap.size, Z.index + 1),
                    J = Math.max(0, Y - A.visibleOptionCount);
                return {
                    ...A,
                    focusedValue: Z.value,
                    visibleFromIndex: J,
                    visibleToIndex: Y
                }
            }
            case "focus-previous-page": {
                if (A.focusedValue === void 0) return A;
                let B = A.optionMap.get(A.focusedValue);
                if (!B) return A;
                let G = Math.max(0, B.index - A.visibleOptionCount),
                    Z = A.optionMap.first;
                while (Z && Z.index < G)
                    if (Z.next) Z = Z.next;
                    else break;
                if (!Z) return A;
                let Y = Math.max(0, Z.index),
                    J = Math.min(A.optionMap.size, Y + A.visibleOptionCount);
                return {
                    ...A,
                    focusedValue: Z.value,
                    visibleFromIndex: Y,
                    visibleToIndex: J
                }
            }
            case "reset":
                return Q.state;
            case "set-focus": {
                if (A.focusedValue === Q.value) return A;
                let B = A.optionMap.get(Q.value);
                if (!B) return A;
                if (B.index >= A.visibleFromIndex && B.index < A.visibleToIndex) return {
                    ...A,
                    focusedValue: Q.value
                };
                let G, Z;
                if (B.index < A.visibleFromIndex) G = B.index, Z = Math.min(A.optionMap.size, G + A.visibleOptionCount);
                else Z = Math.min(A.optionMap.size, B.index + 1), G = Math.max(0, Z - A.visibleOptionCount);
                return {
                    ...A,
                    focusedValue: Q.value,
                    visibleFromIndex: G,
                    visibleToIndex: Z
                }
            }
        }
    },
    gKB = ({
        visibleOptionCount: A,
        options: Q,
        initialFocusValue: B,
        currentViewport: G
    }) => {
        let Z = typeof A === "number" ? Math.min(A, Q.length) : Q.length,
            Y = new UeA(Q),
            J = B !== void 0 && Y.get(B),
            X = J ? B : Y.first?.value,
            I = 0,
            W = Z;
        if (J) {
            let K = J.index;
            if (G)
                if (K >= G.visibleFromIndex && K < G.visibleToIndex) I = G.visibleFromIndex, W = Math.min(Y.size, G.visibleToIndex);
                else if (K < G.visibleFromIndex) I = K, W = Math.min(Y.size, I + Z);
            else W = Math.min(Y.size, K + 1), I = Math.max(0, W - Z);
            else if (K >= Z) W = Math.min(Y.size, K + 1), I = Math.max(0, W - Z);
            I = Math.max(0, Math.min(I, Y.size - 1)), W = Math.min(Y.size, Math.max(Z, W))
        }
        return {
            optionMap: Y,
            visibleOptionCount: Z,
            focusedValue: X,
            visibleFromIndex: I,
            visibleToIndex: W
        }
    };
