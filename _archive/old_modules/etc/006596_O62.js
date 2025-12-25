var O62 = O(() => {
    o2();
    L62 = vN({
        command: lQ(),
        args: KI(lQ()).optional(),
        env: ET(lQ(), lQ()).optional()
    }), i45 = vN({
        name: lQ(),
        email: lQ().email().optional(),
        url: lQ().url().optional()
    }), n45 = vN({
        type: lQ(),
        url: lQ().url()
    }), a45 = L62.partial(), o45 = L62.extend({
        platform_overrides: ET(lQ(), a45).optional()
    }), r45 = vN({
        type: zT(["python", "node", "binary"]),
        entry_point: lQ(),
        mcp_config: o45
    }), s45 = vN({
        claude_desktop: lQ().optional(),
        platforms: KI(zT(["darwin", "win32", "linux"])).optional(),
        runtimes: vN({
            python: lQ().optional(),
            node: lQ().optional()
        }).optional()
    }).passthrough(), t45 = vN({
        name: lQ(),
        description: lQ().optional()
    }), e45 = vN({
        name: lQ(),
        description: lQ().optional(),
        arguments: KI(lQ()).optional(),
        text: lQ()
    }), A65 = vN({
        type: zT(["string", "number", "boolean", "directory", "file"]),
        title: lQ(),
        description: lQ(),
        required: gH().optional(),
        default: N0A([lQ(), dM(), gH(), KI(lQ())]).optional(),
        multiple: gH().optional(),
        sensitive: gH().optional(),
        min: dM().optional(),
        max: dM().optional()
    }), O3Z = ET(lQ(), N0A([lQ(), dM(), gH(), KI(lQ())])), Q65 = vN({
        $schema: lQ().optional(),
        dxt_version: lQ().optional().describe("@deprecated Use manifest_version instead"),
        manifest_version: lQ().optional(),
        name: lQ(),
        display_name: lQ().optional(),
        version: lQ(),
        description: lQ(),
        long_description: lQ().optional(),
        author: i45,
        repository: n45.optional(),
        homepage: lQ().url().optional(),
        documentation: lQ().url().optional(),
        support: lQ().url().optional(),
        icon: lQ().optional(),
        screenshots: KI(lQ()).optional(),
        server: r45,
        tools: KI(t45).optional(),
        tools_generated: gH().optional(),
        prompts: KI(e45).optional(),
        prompts_generated: gH().optional(),
        keywords: KI(lQ()).optional(),
        license: lQ().optional(),
        compatibility: s45.optional(),
        user_config: ET(lQ(), A65).optional()
    }).refine((A) => !!(A.dxt_version || A.manifest_version), {
        message: "Either 'dxt_version' (deprecated) or 'manifest_version' must be provided"
    }), M3Z = vN({
        status: zT(["signed", "unsigned", "self-signed"]),
        publisher: lQ().optional(),
        issuer: lQ().optional(),
        valid_from: lQ().optional(),
        valid_to: lQ().optional(),
        fingerprint: lQ().optional()
    })
});
