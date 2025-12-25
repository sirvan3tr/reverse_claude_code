var PRA = O(() => {
    qG(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    _K = {
        invalidLoopbackAddressType: {
            code: "invalid_loopback_server_address_type",
            desc: "Loopback server address is not type string. This is unexpected."
        },
        unableToLoadRedirectUri: {
            code: "unable_to_load_redirectUrl",
            desc: "Loopback server callback was invoked without a url. This is unexpected."
        },
        noAuthCodeInResponse: {
            code: "no_auth_code_in_response",
            desc: "No auth code found in the server response. Please check your network trace to determine what happened."
        },
        noLoopbackServerExists: {
            code: "no_loopback_server_exists",
            desc: "No loopback server exists yet."
        },
        loopbackServerAlreadyExists: {
            code: "loopback_server_already_exists",
            desc: "Loopback server already exists. Cannot create another."
        },
        loopbackServerTimeout: {
            code: "loopback_server_timeout",
            desc: "Timed out waiting for auth code listener to be registered."
        },
        stateNotFoundError: {
            code: "state_not_found",
            desc: "State not found. Please verify that the request originated from msal."
        },
        thumbprintMissing: {
            code: "thumbprint_missing_from_client_certificate",
            desc: "Client certificate does not contain a SHA-1 or SHA-256 thumbprint."
        },
        redirectUriNotSupported: {
            code: "redirect_uri_not_supported",
            desc: "RedirectUri is not supported in this scenario. Please remove redirectUri from the request."
        }
    };
    aJ = class aJ extends _6 {
        constructor(A, Q) {
            super(A, Q);
            this.name = "NodeAuthError"
        }
        static createInvalidLoopbackAddressTypeError() {
            return new aJ(_K.invalidLoopbackAddressType.code, `${_K.invalidLoopbackAddressType.desc}`)
        }
        static createUnableToLoadRedirectUrlError() {
            return new aJ(_K.unableToLoadRedirectUri.code, `${_K.unableToLoadRedirectUri.desc}`)
        }
        static createNoAuthCodeInResponseError() {
            return new aJ(_K.noAuthCodeInResponse.code, `${_K.noAuthCodeInResponse.desc}`)
        }
        static createNoLoopbackServerExistsError() {
            return new aJ(_K.noLoopbackServerExists.code, `${_K.noLoopbackServerExists.desc}`)
        }
        static createLoopbackServerAlreadyExistsError() {
            return new aJ(_K.loopbackServerAlreadyExists.code, `${_K.loopbackServerAlreadyExists.desc}`)
        }
        static createLoopbackServerTimeoutError() {
            return new aJ(_K.loopbackServerTimeout.code, `${_K.loopbackServerTimeout.desc}`)
        }
        static createStateNotFoundError() {
            return new aJ(_K.stateNotFoundError.code, _K.stateNotFoundError.desc)
        }
        static createThumbprintMissingError() {
            return new aJ(_K.thumbprintMissing.code, _K.thumbprintMissing.desc)
        }
        static createRedirectUriNotSupportedError() {
            return new aJ(_K.redirectUriNotSupported.code, _K.redirectUriNotSupported.desc)
        }
    }
});

