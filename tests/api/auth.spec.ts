import { test, expect } from '../../fixtures/base';

test.describe('API: authentication', () => {
  test('login with valid credentials returns a token @smoke', async ({ api }) => {
    const response = await api.post('/api/login', {
      data: { email: 'eve.holt@reqres.in', password: 'cityslicka' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeTruthy();
  });

  test('login without a password returns 400 @regression', async ({ api }) => {
    const response = await api.post('/api/login', {
      data: { email: 'eve.holt@reqres.in' },
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('Missing password');
  });

  test('registration returns an id and token @smoke', async ({ api }) => {
    const response = await api.post('/api/register', {
      data: { email: 'eve.holt@reqres.in', password: 'pistol' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.token).toBeTruthy();
  });
});
