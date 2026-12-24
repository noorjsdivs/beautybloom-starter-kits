/** @type {import('expo/config').ExpoConfig} */
module.exports = {
  name: "Beauty Bloom Starter",
  slug: "beauty-bloom-starter",
  scheme: "beautybloomstarter",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  ios: { supportsTablet: true, bundleIdentifier: "com.reactbd.beautybloom.starter" },
  android: { package: "com.reactbd.beautybloom.starter" },
  plugins: ["expo-router", "expo-image", "expo-web-browser"],
  experiments: { typedRoutes: true },
};
