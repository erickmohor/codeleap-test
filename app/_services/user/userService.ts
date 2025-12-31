async function signIn({
  username,
}: {
  username: string
}): Promise<{ username: string }> {
  // I put this logic to demonstrate how it would be done in a real scenario,
  // Example: const { data } = await api.post('/auth/signin', { username, password })

  return { username }
}

export const userService = {
  signIn,
}
