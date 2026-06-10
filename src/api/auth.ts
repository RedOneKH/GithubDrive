import { fetcher } from 'utils/fetch';

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

const MOCK_USER: User = {
  id: '1',
  email: 'info@complianceos.io',
  name: 'Material User'
};

const MOCK_TOKEN = 'mock_token_123456';

export const mockLogin = async (data: any): Promise<LoginResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (data.email === 'info@complianceos.io' && data.password === '123456') {
    return {
      token: MOCK_TOKEN,
      user: MOCK_USER
    };
  }
  throw new Error('Invalid email or password');
};

export const mockGetProfile = async (): Promise<User> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_USER;
};

export const loginApi = (data: any): Promise<LoginResponse> => {
  // return fetcher('/api/login', {
  //   method: 'POST',
  //   body: JSON.stringify(data)
  // });
  return mockLogin(data);
};

export const getProfileApi = (): Promise<User> => {
  // return fetcher('/api/me', {
  //   method: 'GET'
  // });
  return mockGetProfile();
};
