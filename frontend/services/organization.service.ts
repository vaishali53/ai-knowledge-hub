import api from '@/lib/axios';

export const createOrganization = async (
  name: string,
) => {
  const response = await api.post(
    '/organizations',
    {
      name,
      plan: 'FREE',
    },
  );

  return response.data;
};

export const getAdminPage =
  async () => {
    const response =
      await api.get(
        '/organizations/admin-only',
      );

    return response.data;
  };