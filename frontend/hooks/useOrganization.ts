'use client';

import { useState } from 'react';

import {
  createOrganization,
} from '@/services/organization.service';

export const useOrganization = () => {

  const [loading, setLoading] =
    useState(false);

  const create = async (
    name: string,
  ) => {

    try {

      setLoading(true);

      const result =
        await createOrganization(name);

      return result;

    } finally {

      setLoading(false);

    }
  };

  return {
    loading,
    create,
  };
};