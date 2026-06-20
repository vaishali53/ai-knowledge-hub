import api from '@/lib/axios';
import { LoginDto, SignupDto } from '@/types/auth.types';

export const login = async (
  data: LoginDto,
) => {
  const response =
    await api.post('/auth/login', data);

  return response.data;
};

export const signup = async (
  data: SignupDto,
) => {
  const response =
    await api.post('/auth/signup', data);

  return response.data;
};