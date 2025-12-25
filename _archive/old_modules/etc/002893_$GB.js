var $GB = U((zGB) => {
    Object.defineProperty(zGB, "__esModule", {
        value: !0
    });
    zGB.envDetector = void 0;
    var Gn8 = y9(),
        Zn8 = S1A(),
        FGB = O3();
    class EGB {
        _MAX_LENGTH = 255;
        _COMMA_SEPARATOR = ",";
        _LABEL_KEY_VALUE_SPLITTER = "=";
        _ERROR_MESSAGE_INVALID_CHARS = "should be a ASCII string with a length greater than 0 and not exceed " + this._MAX_LENGTH + " characters.";
        _ERROR_MESSAGE_INVALID_VALUE = "should be a ASCII string with a length not exceed " + this._MAX_LENGTH + " characters.";
        detect(A) {
            let Q = {},
                B = (0, FGB.getStringFromEnv)("OTEL_RESOURCE_ATTRIBUTES"),
                G = (0, FGB.getStringFromEnv)("OTEL_SERVICE_NAME");
            if (B) try {
                let Z = this._parseResourceAttributes(B);
                Object.assign(Q, Z)
            } catch (Z) {
                Gn8.diag.debug(`EnvDetector failed: ${Z.message}`)
            }
            if (G) Q[Zn8.ATTR_SERVICE_NAME] = G;
            return {
                attributes: Q
            }
        }
        _parseResourceAttributes(A) {
            if (!A) return {};
            let Q = {},
                B = A.split(this._COMMA_SEPARATOR, -1);
            for (let G of B) {
                let Z = G.split(this._LABEL_KEY_VALUE_SPLITTER, -1);
                if (Z.length !== 2) continue;
                let [Y, J] = Z;
                if (Y = Y.trim(), J = J.trim().split(/^"|"$/).join(""), !this._isValidAndNotEmpty(Y)) throw Error(`Attribute key ${this._ERROR_MESSAGE_INVALID_CHARS}`);
                if (!this._isValid(J)) throw Error(`Attribute value ${this._ERROR_MESSAGE_INVALID_VALUE}`);
                Q[Y] = decodeURIComponent(J)
            }
            return Q
        }
        _isValid(A) {
            return A.length <= this._MAX_LENGTH && this._isBaggageOctetString(A)
        }
        _isBaggageOctetString(A) {
            for (let Q = 0; Q < A.length; Q++) {
                let B = A.charCodeAt(Q);
                if (B < 33 || B === 44 || B === 59 || B === 92 || B > 126) return !1
            }
            return !0
        }
        _isValidAndNotEmpty(A) {
            return A.length > 0 && this._isValid(A)
        }
    }
    zGB.envDetector = new EGB
});
