function _r2(A, Q) {
    switch (A) {
        case "npm":
            return `npm update ${Q}`;
        case "yarn":
            return `yarn upgrade ${Q}`;
        case "pnpm":
            return `pnpm update ${Q}`;
        case "bun":
            return `bun update ${Q}`
    }
}

