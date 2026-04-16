const { test, expect } = require('@playwright/test');

test('GET request - fetch users', async ({ request }) => { // request is a fixture..we use 'request' fixture for api testing
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  console.log(body)
  expect(body.length).toBeGreaterThan(0);
});

test('POST request - Create User', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/users', {
    data: {
      name: 'John Doe',
      email: 'john@example.com'
    }
  });

  // Validate status code
  expect(response.status()).toBe(201);

  // Validate response body
  const responseBody = await response.json();
  console.log(responseBody);

  expect(responseBody.name).toBe('John Doe');
});