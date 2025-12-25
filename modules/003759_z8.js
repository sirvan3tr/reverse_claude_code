function z8(A) {
    if (!A) return {};
    let {
        errorMap: Q,
        invalid_type_error: B,
        required_error: G,
        description: Z
    } = A;
    if (Q && (B || G)) throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
    if (Q) return {
        errorMap: Q,
        description: Z
    };
    return {
        errorMap: (J, X) => {
            let {
                message: I
            } = A;
            if (J.code === "invalid_enum_value") return {
                message: I ?? X.defaultError
            };
            if (typeof X.data > "u") return {
                message: I ?? G ?? X.defaultError
            };
            if (J.code !== "invalid_type") return {
                message: X.defaultError
            };
            return {
                message: I ?? B ?? X.defaultError
            }
        },
        description: Z
    }
}
