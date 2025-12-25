function WX1(A, Q = "flagSettings") {
    try {
        let B = Wg5.parse(A);
        return Object.entries(B).map(([G, Z]) => Vg5(G, Z, Q)).filter((G) => G !== null)
    } catch (B) {
        let G = B instanceof Error ? B.message : String(B);
        return k(`Error parsing agents from JSON: ${G}`), t(B instanceof Error ? B : Error(String(B))), []
    }
}

