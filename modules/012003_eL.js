var eL, $W7 = (A, Q) => {
        switch (Q.type) {
            case "focus-next-option": {
                if (!A.focusedValue) return A;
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
                if (!A.focusedValue) return A;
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
            case "toggle-focused-option": {
                if (!A.focusedValue) return A;
                if (A.value.includes(A.focusedValue)) {
                    let B = new Set(A.value);
                    return B.delete(A.focusedValue), {
                        ...A,
                        previousValue: A.value,
                        value: [...B]
                    }
                }
                return {
                    ...A,
                    previousValue: A.value,
                    value: [...A.value, A.focusedValue]
                }
            }
            case "reset":
                return Q.state
        }
    },
    QH9 = ({
        visibleOptionCount: A,
        defaultValue: Q,
        options: B
    }) => {
        let G = typeof A === "number" ? Math.min(A, B.length) : B.length,
            Z = new dD1(B),
            Y = Q ?? [];
        return {
            optionMap: Z,
            visibleOptionCount: G,
            focusedValue: Z.first?.value,
            visibleFromIndex: 0,
            visibleToIndex: G,
            previousValue: Y,
            value: Y
        }
    },
    BH9 = ({
        visibleOptionCount: A = 5,
        options: Q,
        defaultValue: B,
        onChange: G,
        onSubmit: Z
    }) => {
        let [Y, J] = eL.useReducer($W7, {
            visibleOptionCount: A,
            defaultValue: B,
            options: Q
        }, QH9), [X, I] = eL.useState(Q);
        if (Q !== X && !AH9(Q, X)) J({
            type: "reset",
            state: QH9({
                visibleOptionCount: A,
                defaultValue: B,
                options: Q
            })
        }), I(Q);
        let W = eL.useCallback(() => {
                J({
                    type: "focus-next-option"
                })
            }, []),
            K = eL.useCallback(() => {
                J({
                    type: "focus-previous-option"
                })
            }, []),
            V = eL.useCallback(() => {
                J({
                    type: "toggle-focused-option"
                })
            }, []),
            H = eL.useCallback(() => {
                Z?.(Y.value)
            }, [Y.value, Z]),
            D = eL.useMemo(() => {
                return Q.map((F, E) => ({
                    ...F,
                    index: E
                })).slice(Y.visibleFromIndex, Y.visibleToIndex)
            }, [Q, Y.visibleFromIndex, Y.visibleToIndex]);
        return eL.useEffect(() => {
            if (!AH9(Y.previousValue, Y.value)) G?.(Y.value)
        }, [Y.previousValue, Y.value, Q, G]), {
            focusedValue: Y.focusedValue,
            visibleFromIndex: Y.visibleFromIndex,
            visibleToIndex: Y.visibleToIndex,
            value: Y.value,
            visibleOptions: D,
            focusNextOption: W,
            focusPreviousOption: K,
            toggleFocusedOption: V,
            submit: H
        }
    };
