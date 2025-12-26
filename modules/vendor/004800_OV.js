class OV {
    constructor(A, Q, B, G, Z, Y, J, X) {
        this.canonicalAuthority = A, this._canonicalAuthority.validateAsUri(), this.networkInterface = Q, this.cacheManager = B, this.authorityOptions = G, this.regionDiscoveryMetadata = {
            region_used: void 0,
            region_source: void 0,
            region_outcome: void 0
        }, this.logger = Z, this.performanceClient = J, this.correlationId = Y, this.managedIdentity = X || !1, this.regionDiscovery = new $RA(Q, this.logger, this.performanceClient, this.correlationId)
    }
    getAuthorityType(A) {
        if (A.HostNameAndPort.endsWith(c0.CIAM_AUTH_URL)) return XR.Ciam;
        let Q = A.PathSegments;
        if (Q.length) switch (Q[0].toLowerCase()) {
            case c0.ADFS:
                return XR.Adfs;
            case c0.DSTS:
                return XR.Dsts
        }
        return XR.Default
    }
    get authorityType() {
        return this.getAuthorityType(this.canonicalAuthorityUrlComponents)
    }
    get protocolMode() {
        return this.authorityOptions.protocolMode
    }
    get options() {
        return this.authorityOptions
    }
    get canonicalAuthority() {
        return this._canonicalAuthority.urlString
    }
    set canonicalAuthority(A) {
        this._canonicalAuthority = new B8(A), this._canonicalAuthority.validateAsUri(), this._canonicalAuthorityUrlComponents = null
    }
    get canonicalAuthorityUrlComponents() {
        if (!this._canonicalAuthorityUrlComponents) this._canonicalAuthorityUrlComponents = this._canonicalAuthority.getUrlComponents();
        return this._canonicalAuthorityUrlComponents
    }
    get hostnameAndPort() {
        return this.canonicalAuthorityUrlComponents.HostNameAndPort.toLowerCase()
    }
    get tenant() {
        return this.canonicalAuthorityUrlComponents.PathSegments[0]
    }
    get authorizationEndpoint() {
        if (this.discoveryComplete()) return this.replacePath(this.metadata.authorization_endpoint);
        else throw YQ(mC)
    }
    get tokenEndpoint() {
        if (this.discoveryComplete()) return this.replacePath(this.metadata.token_endpoint);
        else throw YQ(mC)
    }
    get deviceCodeEndpoint() {
        if (this.discoveryComplete()) return this.replacePath(this.metadata.token_endpoint.replace("/token", "/devicecode"));
        else throw YQ(mC)
    }
    get endSessionEndpoint() {
        if (this.discoveryComplete()) {
            if (!this.metadata.end_session_endpoint) throw YQ(CQA);
            return this.replacePath(this.metadata.end_session_endpoint)
        } else throw YQ(mC)
    }
    get selfSignedJwtAudience() {
        if (this.discoveryComplete()) return this.replacePath(this.metadata.issuer);
        else throw YQ(mC)
    }
    get jwksUri() {
        if (this.discoveryComplete()) return this.replacePath(this.metadata.jwks_uri);
        else throw YQ(mC)
    }
    canReplaceTenant(A) {
        return A.PathSegments.length === 1 && !OV.reservedTenantDomains.has(A.PathSegments[0]) && this.getAuthorityType(A) === XR.Default && this.protocolMode !== Bz.OIDC
    }
    replaceTenant(A) {
        return A.replace(/{tenant}|{tenantid}/g, this.tenant)
    }
    replacePath(A) {
        let Q = A,
            G = new B8(this.metadata.canonical_authority).getUrlComponents(),
            Z = G.PathSegments;
        return this.canonicalAuthorityUrlComponents.PathSegments.forEach((J, X) => {
            let I = Z[X];
            if (X === 0 && this.canReplaceTenant(G)) {
                let W = new B8(this.metadata.authorization_endpoint).getUrlComponents().PathSegments[0];
                if (I !== W) this.logger.verbose(`Replacing tenant domain name ${I} with id ${W}`), I = W
            }
            if (J !== I) Q = Q.replace(`/${I}/`, `/${J}/`)
        }), this.replaceTenant(Q)
    }
    get defaultOpenIdConfigurationEndpoint() {
        let A = this.hostnameAndPort;
        if (this.canonicalAuthority.endsWith("v2.0/") || this.authorityType === XR.Adfs || this.protocolMode === Bz.OIDC && !this.isAliasOfKnownMicrosoftAuthority(A)) return `${this.canonicalAuthority}.well-known/openid-configuration`;
        return `${this.canonicalAuthority}v2.0/.well-known/openid-configuration`
    }
    discoveryComplete() {
        return !!this.metadata
    }
    async resolveEndpointsAsync() {
        this.performanceClient?.addQueueMeasurement(O0.AuthorityResolveEndpointsAsync, this.correlationId);
        let A = this.getCurrentMetadataEntity(),
            Q = await D5(this.updateCloudDiscoveryMetadata.bind(this), O0.AuthorityUpdateCloudDiscoveryMetadata, this.logger, this.performanceClient, this.correlationId)(A);
        this.canonicalAuthority = this.canonicalAuthority.replace(this.hostnameAndPort, A.preferred_network);
        let B = await D5(this.updateEndpointMetadata.bind(this), O0.AuthorityUpdateEndpointMetadata, this.logger, this.performanceClient, this.correlationId)(A);
        this.updateCachedMetadata(A, Q, {
            source: B
        }), this.performanceClient?.addFields({
            cloudDiscoverySource: Q,
            authorityEndpointSource: B
        }, this.correlationId)
    }
    getCurrentMetadataEntity() {
        let A = this.cacheManager.getAuthorityMetadataByAlias(this.hostnameAndPort);
        if (!A) A = {
            aliases: [],
            preferred_cache: this.hostnameAndPort,
            preferred_network: this.hostnameAndPort,
            canonical_authority: this.canonicalAuthority,
            authorization_endpoint: "",
            token_endpoint: "",
            end_session_endpoint: "",
            issuer: "",
            aliasesFromNetwork: !1,
            endpointsFromNetwork: !1,
            expiresAt: vB1(),
            jwks_uri: ""
        };
        return A
    }
    updateCachedMetadata(A, Q, B) {
        if (Q !== uC.CACHE && B?.source !== uC.CACHE) A.expiresAt = vB1(), A.canonical_authority = this.canonicalAuthority;
        let G = this.cacheManager.generateAuthorityMetadataCacheKey(A.preferred_cache);
        this.cacheManager.setAuthorityMetadata(G, A), this.metadata = A
    }
    async updateEndpointMetadata(A) {
        this.performanceClient?.addQueueMeasurement(O0.AuthorityUpdateEndpointMetadata, this.correlationId);
        let Q = this.updateEndpointMetadataFromLocalSources(A);
        if (Q) {
            if (Q.source === uC.HARDCODED_VALUES) {
                if (this.authorityOptions.azureRegionConfiguration?.azureRegion) {
                    if (Q.metadata) {
                        let G = await D5(this.updateMetadataWithRegionalInformation.bind(this), O0.AuthorityUpdateMetadataWithRegionalInformation, this.logger, this.performanceClient, this.correlationId)(Q.metadata);
                        hXA(A, G, !1), A.canonical_authority = this.canonicalAuthority
                    }
                }
            }
            return Q.source
        }
        let B = await D5(this.getEndpointMetadataFromNetwork.bind(this), O0.AuthorityGetEndpointMetadataFromNetwork, this.logger, this.performanceClient, this.correlationId)();
        if (B) {
            if (this.authorityOptions.azureRegionConfiguration?.azureRegion) B = await D5(this.updateMetadataWithRegionalInformation.bind(this), O0.AuthorityUpdateMetadataWithRegionalInformation, this.logger, this.performanceClient, this.correlationId)(B);
            return hXA(A, B, !0), uC.NETWORK
        } else throw YQ(YQA, this.defaultOpenIdConfigurationEndpoint)
    }
    updateEndpointMetadataFromLocalSources(A) {
        this.logger.verbose("Attempting to get endpoint metadata from authority configuration");
        let Q = this.getEndpointMetadataFromConfig();
        if (Q) return this.logger.verbose("Found endpoint metadata in authority configuration"), hXA(A, Q, !1), {
            source: uC.CONFIG
        };
        if (this.logger.verbose("Did not find endpoint metadata in the config... Attempting to get endpoint metadata from the hardcoded values."), this.authorityOptions.skipAuthorityMetadataCache) this.logger.verbose("Skipping hardcoded metadata cache since skipAuthorityMetadataCache is set to true. Attempting to get endpoint metadata from the network metadata cache.");
        else {
            let G = this.getEndpointMetadataFromHardcodedValues();
            if (G) return hXA(A, G, !1), {
                source: uC.HARDCODED_VALUES,
                metadata: G
            };
            else this.logger.verbose("Did not find endpoint metadata in hardcoded values... Attempting to get endpoint metadata from the network metadata cache.")
        }
        let B = kB1(A);
        if (this.isAuthoritySameType(A) && A.endpointsFromNetwork && !B) return this.logger.verbose("Found endpoint metadata in the cache."), {
            source: uC.CACHE
        };
        else if (B) this.logger.verbose("The metadata entity is expired.");
        return null
    }
    isAuthoritySameType(A) {
        return new B8(A.canonical_authority).getUrlComponents().PathSegments.length === this.canonicalAuthorityUrlComponents.PathSegments.length
    }
    getEndpointMetadataFromConfig() {
        if (this.authorityOptions.authorityMetadata) try {
            return JSON.parse(this.authorityOptions.authorityMetadata)
        } catch (A) {
            throw zZ(RQA)
        }
        return null
    }
    async getEndpointMetadataFromNetwork() {
        this.performanceClient?.addQueueMeasurement(O0.AuthorityGetEndpointMetadataFromNetwork, this.correlationId);
        let A = {},
            Q = this.defaultOpenIdConfigurationEndpoint;
        this.logger.verbose(`Authority.getEndpointMetadataFromNetwork: attempting to retrieve OAuth endpoints from ${Q}`);
        try {
            let B = await this.networkInterface.sendGetRequestAsync(Q, A);
            if (ovB(B.body)) return B.body;
            else return this.logger.verbose("Authority.getEndpointMetadataFromNetwork: could not parse response as OpenID configuration"), null
        } catch (B) {
            return this.logger.verbose(`Authority.getEndpointMetadataFromNetwork: ${B}`), null
        }
    }
    getEndpointMetadataFromHardcodedValues() {
        if (this.hostnameAndPort in he1) return he1[this.hostnameAndPort];
        return null
    }
    async updateMetadataWithRegionalInformation(A) {
        this.performanceClient?.addQueueMeasurement(O0.AuthorityUpdateMetadataWithRegionalInformation, this.correlationId);
        let Q = this.authorityOptions.azureRegionConfiguration?.azureRegion;
        if (Q) {
            if (Q !== c0.AZURE_REGION_AUTO_DISCOVER_FLAG) return this.regionDiscoveryMetadata.region_outcome = HB1.CONFIGURED_NO_AUTO_DETECTION, this.regionDiscoveryMetadata.region_used = Q, OV.replaceWithRegionalInformation(A, Q);
            let B = await D5(this.regionDiscovery.detectRegion.bind(this.regionDiscovery), O0.RegionDiscoveryDetectRegion, this.logger, this.performanceClient, this.correlationId)(this.authorityOptions.azureRegionConfiguration?.environmentRegion, this.regionDiscoveryMetadata);
            if (B) return this.regionDiscoveryMetadata.region_outcome = HB1.AUTO_DETECTION_REQUESTED_SUCCESSFUL, this.regionDiscoveryMetadata.region_used = B, OV.replaceWithRegionalInformation(A, B);
            this.regionDiscoveryMetadata.region_outcome = HB1.AUTO_DETECTION_REQUESTED_FAILED
        }
        return A
    }
    async updateCloudDiscoveryMetadata(A) {
        this.performanceClient?.addQueueMeasurement(O0.AuthorityUpdateCloudDiscoveryMetadata, this.correlationId);
        let Q = this.updateCloudDiscoveryMetadataFromLocalSources(A);
        if (Q) return Q;
        let B = await D5(this.getCloudDiscoveryMetadataFromNetwork.bind(this), O0.AuthorityGetCloudDiscoveryMetadataFromNetwork, this.logger, this.performanceClient, this.correlationId)();
        if (B) return wRA(A, B, !0), uC.NETWORK;
        throw zZ(_QA)
    }
    updateCloudDiscoveryMetadataFromLocalSources(A) {
        this.logger.verbose("Attempting to get cloud discovery metadata  from authority configuration"), this.logger.verbosePii(`Known Authorities: ${this.authorityOptions.knownAuthorities||c0.NOT_APPLICABLE}`), this.logger.verbosePii(`Authority Metadata: ${this.authorityOptions.authorityMetadata||c0.NOT_APPLICABLE}`), this.logger.verbosePii(`Canonical Authority: ${A.canonical_authority||c0.NOT_APPLICABLE}`);
        let Q = this.getCloudDiscoveryMetadataFromConfig();
        if (Q) return this.logger.verbose("Found cloud discovery metadata in authority configuration"), wRA(A, Q, !1), uC.CONFIG;
        if (this.logger.verbose("Did not find cloud discovery metadata in the config... Attempting to get cloud discovery metadata from the hardcoded values."), this.options.skipAuthorityMetadataCache) this.logger.verbose("Skipping hardcoded cloud discovery metadata cache since skipAuthorityMetadataCache is set to true. Attempting to get cloud discovery metadata from the network metadata cache.");
        else {
            let G = dvB(this.hostnameAndPort);
            if (G) return this.logger.verbose("Found cloud discovery metadata from hardcoded values."), wRA(A, G, !1), uC.HARDCODED_VALUES;
            this.logger.verbose("Did not find cloud discovery metadata in hardcoded values... Attempting to get cloud discovery metadata from the network metadata cache.")
        }
        let B = kB1(A);
        if (this.isAuthoritySameType(A) && A.aliasesFromNetwork && !B) return this.logger.verbose("Found cloud discovery metadata in the cache."), uC.CACHE;
        else if (B) this.logger.verbose("The metadata entity is expired.");
        return null
    }
    getCloudDiscoveryMetadataFromConfig() {
        if (this.authorityType === XR.Ciam) return this.logger.verbose("CIAM authorities do not support cloud discovery metadata, generate the aliases from authority host."), OV.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
        if (this.authorityOptions.cloudDiscoveryMetadata) {
            this.logger.verbose("The cloud discovery metadata has been provided as a network response, in the config.");
            try {
                this.logger.verbose("Attempting to parse the cloud discovery metadata.");
                let A = JSON.parse(this.authorityOptions.cloudDiscoveryMetadata),
                    Q = BRA(A.metadata, this.hostnameAndPort);
                if (this.logger.verbose("Parsed the cloud discovery metadata."), Q) return this.logger.verbose("There is returnable metadata attached to the parsed cloud discovery metadata."), Q;
                else this.logger.verbose("There is no metadata attached to the parsed cloud discovery metadata.")
            } catch (A) {
                throw this.logger.verbose("Unable to parse the cloud discovery metadata. Throwing Invalid Cloud Discovery Metadata Error."), zZ(mn)
            }
        }
        if (this.isInKnownAuthorities()) return this.logger.verbose("The host is included in knownAuthorities. Creating new cloud discovery metadata from the host."), OV.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
        return null
    }
    async getCloudDiscoveryMetadataFromNetwork() {
        this.performanceClient?.addQueueMeasurement(O0.AuthorityGetCloudDiscoveryMetadataFromNetwork, this.correlationId);
        let A = `${c0.AAD_INSTANCE_DISCOVERY_ENDPT}${this.canonicalAuthority}oauth2/v2.0/authorize`,
            Q = {},
            B = null;
        try {
            let G = await this.networkInterface.sendGetRequestAsync(A, Q),
                Z, Y;
            if (svB(G.body)) Z = G.body, Y = Z.metadata, this.logger.verbosePii(`tenant_discovery_endpoint is: ${Z.tenant_discovery_endpoint}`);
            else if (evB(G.body)) {
                if (this.logger.warning(`A CloudInstanceDiscoveryErrorResponse was returned. The cloud instance discovery network request's status code is: ${G.status}`), Z = G.body, Z.error === c0.INVALID_INSTANCE) return this.logger.error("The CloudInstanceDiscoveryErrorResponse error is invalid_instance."), null;
                this.logger.warning(`The CloudInstanceDiscoveryErrorResponse error is ${Z.error}`), this.logger.warning(`The CloudInstanceDiscoveryErrorResponse error description is ${Z.error_description}`), this.logger.warning("Setting the value of the CloudInstanceDiscoveryMetadata (returned from the network) to []"), Y = []
            } else return this.logger.error("AAD did not return a CloudInstanceDiscoveryResponse or CloudInstanceDiscoveryErrorResponse"), null;
            this.logger.verbose("Attempting to find a match between the developer's authority and the CloudInstanceDiscoveryMetadata returned from the network request."), B = BRA(Y, this.hostnameAndPort)
        } catch (G) {
            if (G instanceof _6) this.logger.error(`There was a network error while attempting to get the cloud discovery instance metadata.
Error: ${G.errorCode}
Error Description: ${G.errorMessage}`);
            else {
                let Z = G;
                this.logger.error(`A non-MSALJS error was thrown while attempting to get the cloud instance discovery metadata.
Error: ${Z.name}
Error Description: ${Z.message}`)
            }
            return null
        }
        if (!B) this.logger.warning("The developer's authority was not found within the CloudInstanceDiscoveryMetadata returned from the network request."), this.logger.verbose("Creating custom Authority for custom domain scenario."), B = OV.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
        return B
    }
    isInKnownAuthorities() {
        return this.authorityOptions.knownAuthorities.filter((Q) => {
            return Q && B8.getDomainFromUrl(Q).toLowerCase() === this.hostnameAndPort
        }).length > 0
    }
    static generateAuthority(A, Q) {
        let B;
        if (Q && Q.azureCloudInstance !== zu.None) {
            let G = Q.tenant ? Q.tenant : c0.DEFAULT_COMMON_TENANT;
            B = `${Q.azureCloudInstance}/${G}/`
        }
        return B ? B : A
    }
    static createCloudDiscoveryMetadataFromHost(A) {
        return {
            preferred_network: A,
            preferred_cache: A,
            aliases: [A]
        }
    }
    getPreferredCache() {
        if (this.managedIdentity) return c0.DEFAULT_AUTHORITY_HOST;
        else if (this.discoveryComplete()) return this.metadata.preferred_cache;
        else throw YQ(mC)
    }
    isAlias(A) {
        return this.metadata.aliases.indexOf(A) > -1
    }
    isAliasOfKnownMicrosoftAuthority(A) {
        return ue1.has(A)
    }
    static isPublicCloudAuthority(A) {
        return c0.KNOWN_PUBLIC_CLOUDS.indexOf(A) >= 0
    }
    static buildRegionalAuthorityString(A, Q, B) {
        let G = new B8(A);
        G.validateAsUri();
        let Z = G.getUrlComponents(),
            Y = `${Q}.${Z.HostNameAndPort}`;
        if (this.isPublicCloudAuthority(Z.HostNameAndPort)) Y = `${Q}.${c0.REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX}`;
        let J = B8.constructAuthorityUriFromObject({
            ...G.getUrlComponents(),
            HostNameAndPort: Y
        }).urlString;
        if (B) return `${J}?${B}`;
        return J
    }
    static replaceWithRegionalInformation(A, Q) {
        let B = {
            ...A
        };
        if (B.authorization_endpoint = OV.buildRegionalAuthorityString(B.authorization_endpoint, Q), B.token_endpoint = OV.buildRegionalAuthorityString(B.token_endpoint, Q), B.end_session_endpoint) B.end_session_endpoint = OV.buildRegionalAuthorityString(B.end_session_endpoint, Q);
        return B
    }
    static transformCIAMAuthority(A) {
        let Q = A,
            G = new B8(A).getUrlComponents();
        if (G.PathSegments.length === 0 && G.HostNameAndPort.endsWith(c0.CIAM_AUTH_URL)) {
            let Z = G.HostNameAndPort.split(".")[0];
            Q = `${Q}${Z}${c0.AAD_TENANT_DOMAIN_SUFFIX}`
        }
        return Q
    }
}

