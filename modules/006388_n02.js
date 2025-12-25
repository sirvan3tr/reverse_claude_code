function n02(A, Q) {
    let B = A.toLowerCase();
    if (!iBA.has(B)) return null;
    if (Q.source === "github") {
        if (!(Q.repo || "").toLowerCase().startsWith(`${U31}/`)) return `The name '${A}' is reserved for official Anthropic marketplaces. Only repositories from 'github.com/${U31}/' can use this name.`;
        return null
    }
    if (Q.source === "git" && Q.url) {
        let G = Q.url.toLowerCase(),
            Z = G.includes("github.com/anthropics/"),
            Y = G.includes("git@github.com:anthropics/");
        if (Z || Y) return null;
        return `The name '${A}' is reserved for official Anthropic marketplaces. Only repositories from 'github.com/${U31}/' can use this name.`
    }
    return `The name '${A}' is reserved for official Anthropic marketplaces and can only be used with GitHub sources from the '${U31}' organization.`
}

