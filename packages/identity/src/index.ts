export interface AuthIdentity {
  provider: 'x';
  providerUserId: string;
}

export interface XProfileMetadata {
  username?: string;
  displayName?: string;
  avatarUrl?: string;
}

export interface MemberIdentity {
  internalUserId: string;
  memberId: string;
  auth: AuthIdentity;
  profile?: XProfileMetadata;
}

export function createAuthIdentity(providerUserId: string): AuthIdentity {
  if (!providerUserId.trim()) {
    throw new Error('providerUserId cannot be empty');
  }

  return { provider: 'x', providerUserId };
}
