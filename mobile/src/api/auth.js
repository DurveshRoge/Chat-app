import { createClient } from './client';

export async function registerApi({ name, email, password }) {
  const client = createClient();
  const { data } = await client.post('/auth/register', { name, email, password });
  return data;
}

export async function loginApi({ email, password }) {
  const client = createClient();
  const { data } = await client.post('/auth/login', { email, password });
  return data;
}


