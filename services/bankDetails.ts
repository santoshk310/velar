import { API_DOMAIN } from '../config/api';

export interface BankDetails {
  account_holder_name: string;
  account_number: string;
  ifsc_code: string;
}

export async function saveBankDetails(data: BankDetails, token: string) {
  const response = await fetch(`${API_DOMAIN}/api/bank-details/`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to save bank details');
  }

  return response.json();
}

export async function getBankDetails(token: string): Promise<BankDetails | null> {
  const response = await fetch(`${API_DOMAIN}/api/bank-details/`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Failed to fetch bank details');
  }

  return response.json();
}
