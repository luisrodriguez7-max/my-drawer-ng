process.env.CHROME_BIN =
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],

    files: [
      {
        pattern: 'tests/**/*.spec.ts',
        watched: true
      }
    ],

    preprocessors: {
      'tests/**/*.spec.ts': ['webpack']
    },

    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: {
        extensions: ['.ts', '.js']
      },
      module: {
        rules: [
          {
            test: /\.ts$/,
            use: {
              loader: 'ts-loader',
              options: {
                transpileOnly: true,
                compilerOptions: {
                  module: 'commonjs',
                  moduleResolution: 'bundler',
                  target: 'ES2020',
                  experimentalDecorators: true,
                  emitDecoratorMetadata: true,
                  noEmitHelpers: false,
                  importHelpers: false,
                  skipLibCheck: true
                }
              }
            },
            exclude: /node_modules/
          }
        ]
      }
    },

    reporters: ['progress', 'junit'],

    junitReporter: {
      outputDir: 'reports',
      outputFile: 'junit-results.xml',
      useBrowserName: false,
      suite: 'NativeScript Redux Jasmine Tests'
    },

    browsers: ['EdgeHeadless'],

    customLaunchers: {
      EdgeHeadless: {
        base: 'ChromeHeadless',
        flags: [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--disable-dev-shm-usage'
        ]
      }
    },

    singleRun: true,
    restartOnFileChange: false
  });
};