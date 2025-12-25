var mTA = O(() => {
    o2();
    $Q2 = kN({
        command: lQ(),
        args: KI(lQ()).optional(),
        env: ET(lQ(), lQ()).optional()
    }), uA5 = kN({
        name: lQ(),
        email: lQ().email().optional(),
        url: lQ().url().optional()
    }), mA5 = kN({
        type: lQ(),
        url: lQ().url()
    }), dA5 = $Q2.partial(), pA5 = $Q2.extend({
        platform_overrides: ET(lQ(), dA5).optional()
    }), cA5 = kN({
        type: zT(["python", "node", "binary"]),
        entry_point: lQ(),
        mcp_config: pA5
    }), lA5 = kN({
        claude_desktop: lQ().optional(),
        platforms: KI(zT(["darwin", "win32", "linux"])).optional(),
        runtimes: kN({
            python: lQ().optional(),
            node: lQ().optional()
        }).optional()
    }).passthrough(), iA5 = kN({
        name: lQ(),
        description: lQ().optional()
    }), nA5 = kN({
        name: lQ(),
        description: lQ().optional(),
        arguments: KI(lQ()).optional(),
        text: lQ()
    }), aA5 = kN({
        type: zT(["string", "number", "boolean", "directory", "file"]),
        title: lQ(),
        description: lQ(),
        required: gH().optional(),
        default: N0A([lQ(), dM(), gH(), KI(lQ())]).optional(),
        multiple: gH().optional(),
        sensitive: gH().optional(),
        min: dM().optional(),
        max: dM().optional()
    }), y6Z = ET(lQ(), N0A([lQ(), dM(), gH(), KI(lQ())])), j31 = kN({
        $schema: lQ().optional(),
        dxt_version: lQ().optional().describe("@deprecated Use manifest_version instead"),
        manifest_version: lQ().optional(),
        name: lQ(),
        display_name: lQ().optional(),
        version: lQ(),
        description: lQ(),
        long_description: lQ().optional(),
        author: uA5,
        repository: mA5.optional(),
        homepage: lQ().url().optional(),
        documentation: lQ().url().optional(),
        support: lQ().url().optional(),
        icon: lQ().optional(),
        screenshots: KI(lQ()).optional(),
        server: cA5,
        tools: KI(iA5).optional(),
        tools_generated: gH().optional(),
        prompts: KI(nA5).optional(),
        prompts_generated: gH().optional(),
        keywords: KI(lQ()).optional(),
        license: lQ().optional(),
        privacy_policies: KI(lQ()).optional(),
        compatibility: lA5.optional(),
        user_config: ET(lQ(), aA5).optional()
    }).refine((A) => !!(A.dxt_version || A.manifest_version), {
        message: "Either 'dxt_version' (deprecated) or 'manifest_version' must be provided"
    }), v6Z = kN({
        status: zT(["signed", "unsigned", "self-signed"]),
        publisher: lQ().optional(),
        issuer: lQ().optional(),
        valid_from: lQ().optional(),
        valid_to: lQ().optional(),
        fingerprint: lQ().optional()
    })
});
