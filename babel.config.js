module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Must remain last per react-native-worklets / Reanimated 4 setup
    'react-native-worklets/plugin',
  ],
};
