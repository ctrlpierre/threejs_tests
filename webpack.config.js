//Ensure html-webpack-plugin is pre-installed via npm.
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  module: {
    rules: [
      {
        test: /\.txt$/,
        use: [
          {
            loader: 'html-loader',
            options: {minimise: true}
          }
        ]
      },
    ]
  },
  plugins:
  [
    new HtmlWebpackPlugin(
        {template : './src/index.html', filename : './index.html'}),
    new CopyPlugin({patterns : [ {from : './src/assets', to : './assets'} ]})
  ],
  watchOptions: {
    poll: true,
    ignored: /node_modules/
  }
};
