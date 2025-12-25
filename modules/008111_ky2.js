function ky2(A) {
    let Q = A.name,
        B = A.whenToUse ? `${A.description} - ${A.whenToUse}` : A.description,
        G = A.type === "prompt" ? A.source === "localSettings" ? "project" : A.source === "userSettings" ? "user" : A.source === "plugin" ? "plugin" : "managed" : "unknown";
    if (A.name !== A.userFacingName() && A.type === "prompt" && A.source === "plugin") k(`Skill prompt: showing "${A.name}" (userFacingName="${A.userFacingName()}")`);
    return `<skill>
<name>
${Q}
</name>
<description>
${B}
</description>
<location>
${G}
</location>
</skill>`
}

