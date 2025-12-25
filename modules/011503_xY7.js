async function xY7(A) {
    try {
        let [Q, B] = await Promise.all([sL0(A).catch((G) => {
            return t(G instanceof Error ? G : Error("Failed to load skill directory commands")), k("Skill directory commands failed to load, continuing without them"), []
        }), sG0().catch((G) => {
            return t(G instanceof Error ? G : Error("Failed to load plugin skills")), k("Plugin skills failed to load, continuing without them"), []
        })]);
        return k(`getSkills returning: ${Q.length} skill dir commands, ${B.length} plugin skills`), {
            skillDirCommands: Q,
            pluginSkills: B
        }
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error("Unexpected error loading skills")), k("Unexpected error in getSkills, returning empty"), {
            skillDirCommands: [],
            pluginSkills: []
        }
    }
}

