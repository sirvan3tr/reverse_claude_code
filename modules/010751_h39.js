function h39() {
    return iT0().map((Q) => ({
        name: Q.name,
        value: process.env[Q.name],
        ...Q.validate(process.env[Q.name])
    })).filter((Q) => Q.status !== "valid")
}
