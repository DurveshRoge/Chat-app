import { createClient } from './client';

export async function listUsersApi(token) {
  const client = createClient(token);
  const { data } = await client.get('/users');
  return data.users;
}

export async function ensureConversationApi(token, userId) {
  const client = createClient(token);
  const { data } = await client.post('/users/ensure-conversation', { userId });
  return data.conversationId;
}

export async function getMessagesApi(token, conversationId, { limit = 30, before } = {}) {
  const client = createClient(token);
  const params = {};
  if (limit) params.limit = limit;
  if (before) params.before = before;
  const { data } = await client.get(`/conversations/${conversationId}/messages`, { params });
  return data.messages;
}


