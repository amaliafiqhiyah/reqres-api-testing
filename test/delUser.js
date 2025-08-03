const fetch = require('node-fetch');
const { expect } = require('chai');

describe('DELETE User on Reqres API', function () {
  it('should return 204 No Content', async function () {
    const response = await fetch('https://reqres.in/api/users/2', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
         'x-api-key':'reqres-free-v1',
      },
    });

    // Assert status code
    expect(response.status).to.equal(204);

    // Optional: response body should be empty
    const body = await response.text();
    expect(body).to.equal('');
  });
});
