/**
 * Using localStorage to temporarily store user data as requested
 */

export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
}

export const saveUser = (user: any) => {
  const users = getUsers();
  // Simple check to prevent duplicate username
  const exists = users.find((u: any) => u.username === user.username);
  if (!exists) {
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }
}

export const getSession = () => {
  const session = localStorage.getItem('session');
  return session ? JSON.parse(session) : null;
}

export const saveSession = (user: any) => {
  localStorage.setItem('session', JSON.stringify(user));
}

export const clearSession = () => {
  localStorage.removeItem('session');
}