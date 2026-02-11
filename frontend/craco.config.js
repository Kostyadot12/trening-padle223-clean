const path = require("path");

const webpackConfig = {
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    configure: (webpackConfig) => {
      webpackConfig.watchOptions = {
        ...webpackConfig.watchOptions,
        ignored: [
          '**/node_modules/**',
          '**/.git/**',
          '**/build/**',
          '**/dist/**',
          '**/coverage/**',
          '**/public/**',
        ],
      };
      return webpackConfig;
    },
  },
  devServer: (devServerConfig) => {
    devServerConfig.port = 5000;
    devServerConfig.host = '0.0.0.0';
    devServerConfig.allowedHosts = 'all';
    return devServerConfig;
  },
};

module.exports = webpackConfig;
