const path = require('path');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.entry = {
        main: path.resolve(__dirname, 'src/main.tsx'),
      };
      return webpackConfig;
    },
  },
};