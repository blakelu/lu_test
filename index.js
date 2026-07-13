function hello() {
  return 'Hello from lu_test';
}

if (require.main === module) {
  console.log(hello());
}

module.exports = {
  hello
};
