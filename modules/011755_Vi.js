function Vi(A) {
    let Q = u1A(A);
    return {
        customIDs: {
            sessionId: Q.sessionId,
            organizationUUID: Q.organizationUuid,
            accountUUID: Q.accountUuid
        },
        userID: Q.deviceId,
        appVersion: Q.appVersion,
        email: Q.email,
        custom: {
            userType: Q.userType,
            organizationUuid: Q.organizationUuid,
            accountUuid: Q.accountUuid,
            subscriptionType: Q.subscriptionType ?? "",
            firstTokenTime: Q.firstTokenTime ?? 0,
            ...Q.githubActionsMetadata && {
                githubActor: Q.githubActionsMetadata.actor,
                githubActorId: Q.githubActionsMetadata.actorId,
                githubRepository: Q.githubActionsMetadata.repository,
                githubRepositoryId: Q.githubActionsMetadata.repositoryId,
                githubRepositoryOwner: Q.githubActionsMetadata.repositoryOwner,
                githubRepositoryOwnerId: Q.githubActionsMetadata.repositoryOwnerId
            }
        }
    }
}

