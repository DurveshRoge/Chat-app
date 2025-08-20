module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@api': './src/api',
            '@screens': './src/screens',
            '@context': './src/context',
            '@hooks': './src/hooks',
            '@components': './src/components'
          }
        }
      ]
    ]
  };
};


