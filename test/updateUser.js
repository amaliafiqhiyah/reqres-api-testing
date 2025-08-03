const fetch = require('node-fetch');
const { expect } = require('chai');

describe('PATCH Update User on Reqres API', function () {
  it('should update user and return updatedAt', async function () {
    const response = await fetch('https://reqres.in/api/users/2', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
         'x-api-key':'reqres-free-v1',
      },
      body: JSON.stringify({
        name: 'amalia',
        job: 'senior QA engineer'
      })
    });

    const data = await response.json();

    // Assert status code
    expect(response.status).to.equal(200);

    // Assert response body
    expect(data).to.include({
      name: 'amalia',
      job: 'senior QA engineer'
    });

    // Assert updatedAt exists
    expect(data).to.have.property('updatedAt').that.is.a('string');
  });
});