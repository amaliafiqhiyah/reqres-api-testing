const fetch = require('node-fetch');
const { expect } = require('chai');

describe('POST Create User with fetch', function () {
  it('should return 201 Created', async function () {
    const response = await fetch('https://reqres.in/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key':'reqres-free-v1',
      },
      body: JSON.stringify({ name: 'amalia', job: 'qa engineer' })
    });

    const data = await response.json();

    expect(response.status).to.equal(201);
    expect(data).to.include.keys('id', 'createdAt');
    expect(data.name).to.equal('amalia');
    expect(data.job).to.equal('qa engineer');
  });
});