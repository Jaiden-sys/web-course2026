module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    import: ['features/support/*.mjs', 'features/steps/*.mjs'],
    format: ['progress', 'html:../test-results/bdd-report.html'],
  },
};
