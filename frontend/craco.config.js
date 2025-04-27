module.exports = {
  jest: {
    configure: (jestConfig) => {
      jestConfig.transformIgnorePatterns = ["/node_modules/(?!axios)/"];
      jestConfig.moduleNameMapper = {
        "^axios$": "axios/dist/node/axios.cjs",
      };
      return jestConfig;
    },
  },
};
