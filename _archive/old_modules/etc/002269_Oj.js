var Oj = U((zl) => {
    var HUA = AW(),
        wNQ = UNQ(),
        A56 = (A) => {
            return {
                setRegion(Q) {
                    A.region = Q
                },
                region() {
                    return A.region
                }
            }
        },
        Q56 = (A) => {
            return {
                region: A.region()
            }
        };
    Object.defineProperty(zl, "NODE_REGION_CONFIG_FILE_OPTIONS", {
        enumerable: !0,
        get: function() {
            return HUA.NODE_REGION_CONFIG_FILE_OPTIONS
        }
    });
    Object.defineProperty(zl, "NODE_REGION_CONFIG_OPTIONS", {
        enumerable: !0,
        get: function() {
            return HUA.NODE_REGION_CONFIG_OPTIONS
        }
    });
    Object.defineProperty(zl, "REGION_ENV_NAME", {
        enumerable: !0,
        get: function() {
            return HUA.REGION_ENV_NAME
        }
    });
    Object.defineProperty(zl, "REGION_INI_NAME", {
        enumerable: !0,
        get: function() {
            return HUA.REGION_INI_NAME
        }
    });
    Object.defineProperty(zl, "resolveRegionConfig", {
        enumerable: !0,
        get: function() {
            return HUA.resolveRegionConfig
        }
    });
    zl.getAwsRegionExtensionConfiguration = A56;
    zl.resolveAwsRegionExtensionConfiguration = Q56;
    Object.keys(wNQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(zl, A)) Object.defineProperty(zl, A, {
            enumerable: !0,
            get: function() {
                return wNQ[A]
            }
        })
    })
});
