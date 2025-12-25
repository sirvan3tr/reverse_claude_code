var mRA = U((ifG, FfB) => {
    var oN3 = Number.MAX_SAFE_INTEGER || 9007199254740991,
        rN3 = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
    FfB.exports = {
        MAX_LENGTH: 256,
        MAX_SAFE_COMPONENT_LENGTH: 16,
        MAX_SAFE_BUILD_LENGTH: 250,
        MAX_SAFE_INTEGER: oN3,
        RELEASE_TYPES: rN3,
        SEMVER_SPEC_VERSION: "2.0.0",
        FLAG_INCLUDE_PRERELEASE: 1,
        FLAG_LOOSE: 2
    }
});
