var z81 = O(() => {
    OIA();
    RF = F40().superRefine((A, Q) => {
        if (!URL.canParse(A)) return Q.addIssue({
            code: u40.custom,
            message: "URL must be parseable",
            fatal: !0
        }), $_A
    }).refine((A) => {
        let Q = new URL(A);
        return Q.protocol !== "javascript:" && Q.protocol !== "data:" && Q.protocol !== "vbscript:"
    }, {
        message: "URL cannot use javascript:, data:, or vbscript: scheme"
    }), GA2 = qF({
        resource: p1().url(),
        authorization_servers: dB(RF).optional(),
        jwks_uri: p1().url().optional(),
        scopes_supported: dB(p1()).optional(),
        bearer_methods_supported: dB(p1()).optional(),
        resource_signing_alg_values_supported: dB(p1()).optional(),
        resource_name: p1().optional(),
        resource_documentation: p1().optional(),
        resource_policy_uri: p1().url().optional(),
        resource_tos_uri: p1().url().optional(),
        tls_client_certificate_bound_access_tokens: $Z().optional(),
        authorization_details_types_supported: dB(p1()).optional(),
        dpop_signing_alg_values_supported: dB(p1()).optional(),
        dpop_bound_access_tokens_required: $Z().optional()
    }), h30 = qF({
        issuer: p1(),
        authorization_endpoint: RF,
        token_endpoint: RF,
        registration_endpoint: RF.optional(),
        scopes_supported: dB(p1()).optional(),
        response_types_supported: dB(p1()),
        response_modes_supported: dB(p1()).optional(),
        grant_types_supported: dB(p1()).optional(),
        token_endpoint_auth_methods_supported: dB(p1()).optional(),
        token_endpoint_auth_signing_alg_values_supported: dB(p1()).optional(),
        service_documentation: RF.optional(),
        revocation_endpoint: RF.optional(),
        revocation_endpoint_auth_methods_supported: dB(p1()).optional(),
        revocation_endpoint_auth_signing_alg_values_supported: dB(p1()).optional(),
        introspection_endpoint: p1().optional(),
        introspection_endpoint_auth_methods_supported: dB(p1()).optional(),
        introspection_endpoint_auth_signing_alg_values_supported: dB(p1()).optional(),
        code_challenge_methods_supported: dB(p1()).optional(),
        client_id_metadata_document_supported: $Z().optional()
    }), _r3 = qF({
        issuer: p1(),
        authorization_endpoint: RF,
        token_endpoint: RF,
        userinfo_endpoint: RF.optional(),
        jwks_uri: RF,
        registration_endpoint: RF.optional(),
        scopes_supported: dB(p1()).optional(),
        response_types_supported: dB(p1()),
        response_modes_supported: dB(p1()).optional(),
        grant_types_supported: dB(p1()).optional(),
        acr_values_supported: dB(p1()).optional(),
        subject_types_supported: dB(p1()),
        id_token_signing_alg_values_supported: dB(p1()),
        id_token_encryption_alg_values_supported: dB(p1()).optional(),
        id_token_encryption_enc_values_supported: dB(p1()).optional(),
        userinfo_signing_alg_values_supported: dB(p1()).optional(),
        userinfo_encryption_alg_values_supported: dB(p1()).optional(),
        userinfo_encryption_enc_values_supported: dB(p1()).optional(),
        request_object_signing_alg_values_supported: dB(p1()).optional(),
        request_object_encryption_alg_values_supported: dB(p1()).optional(),
        request_object_encryption_enc_values_supported: dB(p1()).optional(),
        token_endpoint_auth_methods_supported: dB(p1()).optional(),
        token_endpoint_auth_signing_alg_values_supported: dB(p1()).optional(),
        display_values_supported: dB(p1()).optional(),
        claim_types_supported: dB(p1()).optional(),
        claims_supported: dB(p1()).optional(),
        service_documentation: p1().optional(),
        claims_locales_supported: dB(p1()).optional(),
        ui_locales_supported: dB(p1()).optional(),
        claims_parameter_supported: $Z().optional(),
        request_parameter_supported: $Z().optional(),
        request_uri_parameter_supported: $Z().optional(),
        require_request_uri_registration: $Z().optional(),
        op_policy_uri: RF.optional(),
        op_tos_uri: RF.optional(),
        client_id_metadata_document_supported: $Z().optional()
    }), ZA2 = CB({
        ..._r3.shape,
        ...h30.pick({
            code_challenge_methods_supported: !0
        }).shape
    }), YA2 = CB({
        access_token: p1(),
        id_token: p1().optional(),
        token_type: p1(),
        expires_in: IjA.number().optional(),
        scope: p1().optional(),
        refresh_token: p1().optional()
    }).strip(), E81 = CB({
        error: p1(),
        error_description: p1().optional(),
        error_uri: p1().optional()
    }), BA2 = RF.optional().or(B9("").transform(() => {
        return
    })), jr3 = CB({
        redirect_uris: dB(RF),
        token_endpoint_auth_method: p1().optional(),
        grant_types: dB(p1()).optional(),
        response_types: dB(p1()).optional(),
        client_name: p1().optional(),
        client_uri: RF.optional(),
        logo_uri: BA2,
        scope: p1().optional(),
        contacts: dB(p1()).optional(),
        tos_uri: BA2,
        policy_uri: p1().optional(),
        jwks_uri: RF.optional(),
        jwks: S40().optional(),
        software_id: p1().optional(),
        software_version: p1().optional(),
        software_statement: p1().optional()
    }).strip(), Tr3 = CB({
        client_id: p1(),
        client_secret: p1().optional(),
        client_id_issued_at: g7().optional(),
        client_secret_expires_at: g7().optional()
    }).strip(), JA2 = jr3.merge(Tr3), zQZ = CB({
        error: p1(),
        error_description: p1().optional()
    }).strip(), CQZ = CB({
        token: p1(),
        token_type_hint: p1().optional()
    }).strip()
});

