function hd(A, Q) {
    let B = Cs(),
        G = Q?.weekStartsOn ?? Q?.locale?.options?.weekStartsOn ?? B.weekStartsOn ?? B.locale?.options?.weekStartsOn ?? 0,
        Z = vI(A, Q?.in),
        Y = Z.getDay(),
        J = (Y < G ? 7 : 0) + Y - G;
    return Z.setDate(Z.getDate() - J), Z.setHours(0, 0, 0, 0), Z
}
