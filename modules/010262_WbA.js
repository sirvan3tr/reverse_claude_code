function WbA() {
    let A = PhA.validate(process.env.BASH_MAX_OUTPUT_LENGTH);
    if (A.status === "capped") k(`BASH_MAX_OUTPUT_LENGTH ${A.message}`);
    return A.effective
}

