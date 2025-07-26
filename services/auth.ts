import { API_DOMAIN } from '../config/api';

export async function changePassword(token: string, oldPassword: string, newPassword: string) {
  const response = await fetch(`${API_DOMAIN}/api/change-password/`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      old_password: oldPassword,
      new_password: newPassword,
    }),
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to change password');
  }

  return data;
}
