/**
 * clauderemotecontroltest - A simple hello world library
 */

function hello(name) {
  if (name) {
    return `Hello, ${name}!`;
  }
  return "Hello, World!";
}

module.exports = { hello };
