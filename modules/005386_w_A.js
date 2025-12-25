function w_A(A) {
    let Q = Object.values(A).filter((G) => typeof G === "number");
    return Object.entries(A).filter(([G, Z]) => Q.indexOf(+G) === -1).map(([G, Z]) => Z)
}

