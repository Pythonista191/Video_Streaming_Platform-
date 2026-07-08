export function serializeAuthUser(user: { id: string; email: string }) {
  return {
    id: user.id,
    email: user.email
  };
}
