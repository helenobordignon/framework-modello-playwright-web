module.exports = {
  default: {
    requireModule: ["tsx/cjs"],
    require: ["features/support/**/*.ts", "features/step_definitions/**/*.ts"],
    paths: ["features/**/*.feature"],
    format: ["progress", "json:reports/cucumber-report.json", "html:reports/cucumber-report.html"],
    parallel: 2,
    retry: 1,
    tags: "not @wip",
    publishQuiet: true
  }
};
