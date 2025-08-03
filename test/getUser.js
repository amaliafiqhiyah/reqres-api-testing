const assert = require("assert");
const { expect } = require("chai");



describe('GET Users from Reqres API', function () {
  it('should return page 2 with users data', async function () {
    const response = await fetch('https://reqres.in/api/users?page=2');

    //assert
    assert.strictEqual(response.status, 200);
 
  });
});