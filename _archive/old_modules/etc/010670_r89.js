function r89() {
    return [{
        label: "Setting sources",
        value: H0A().filter((G) => {
            let Z = gB(G);
            return Z !== null && Object.keys(Z).length > 0
        }).map((G) => {
            if (G === "policySettings") {
                let Z = G39();
                if (Z === null) return null;
                return Z === "remote" ? "Enterprise managed settings (remote)" : "Enterprise managed settings (local)"
            }
            return vFB(G)
        }).filter((G) => G !== null)
    }]
}
