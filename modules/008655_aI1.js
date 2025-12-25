function aI1(A) {
    try {
        let Q = new Jd2.default({
            allErrors: !0
        });
        if (!Q.validateSchema(A)) throw Error(`Invalid JSON Schema: ${Q.errorsText(Q.errors)}`);
        let G = Q.compile(A);
        return {
            ...PC0,
            inputJSONSchema: A,
            async call(Z) {
                if (!G(Z)) {
                    let J = G.errors?.map((X) => `${X.dataPath||"root"}: ${X.message}`).join(", ");
                    throw Error(`Output does not match required schema: ${J}`)
                }
                return {
                    data: "Structured output provided successfully",
                    structured_output: Z
                }
            }
        }
    } catch {
        return null
    }
}
