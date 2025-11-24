const { Then } = require('@cucumber/cucumber');
const assert = require('assert');

Then('the two captured product identifiers should be different', function () {
  assert.ok(this.lastProductIdentifier !== this.secondProductIdentifier, 'Product identifiers are identical');
});

// generic url validation
Then('the current url should not end with {string}', async function (suffix) {
  const url = await this.driver.getCurrentUrl();
  assert.ok(!url.endsWith(suffix), `URL ends with ${suffix}`);
});
