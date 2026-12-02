import { test, expect } from '../../fixtures/base';

test.describe('API: users', () => {
  test('GET single user returns 200 with expected payload @smoke', async ({ api }) => {
    const response = await api.get('/api/users/2');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data.id).toBe(2);
    expect(body.data.email).toBe('janet.weaver@reqres.in');
    expect(body.data).toHaveProperty('first_name');
    expect(body.data).toHaveProperty('last_name');
    expect(body.data).toHaveProperty('avatar');
  });

  test('GET a user that does not exist returns 404 @regression', async ({ api }) => {
    const response = await api.get('/api/users/23');
    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({});
  });

  test('GET user list returns a paginated collection @regression', async ({ api }) => {
    const response = await api.get('/api/users?page=2');
    expect(response.ok()).toBe(true);

    const body = await response.json();
    expect(body.page).toBe(2);
    expect(body.data.length).toBeGreaterThan(0);
    for (const user of body.data) {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('email');
    }
  });

  test('POST creates a user and echoes the payload @smoke', async ({ api }) => {
    const payload = { name: 'QA Engineer', job: 'Test Automation' };
    const response = await api.post('/api/users', { data: payload });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });

  test('PUT updates a user fully @regression', async ({ api }) => {
    const payload = { name: 'Updated Name', job: 'Senior QA' };
    const response = await api.put('/api/users/2', { data: payload });

    expect(response.ok()).toBe(true);
    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body).toHaveProperty('updatedAt');
  });

  test('DELETE removes a user @regression', async ({ api }) => {
    const response = await api.delete('/api/users/2');
    expect(response.status()).toBe(204);
  });
});
