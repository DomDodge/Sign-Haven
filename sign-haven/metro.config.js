// Metro bundler config. Starts from Expo's defaults and adds one fix.
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Fix: three is ESM-only now. Its CommonJS entry (three.cjs) calls
// process.emitWarning, which doesn't exist in React Native, so the app crashes
// when @react-three/fiber/native does require("three").
// Point every import of "three" straight at the ES module build instead.
const threeModulePath = path.resolve(__dirname, "node_modules/three/build/three.module.js");

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "three") {
    return { type: "sourceFile", filePath: threeModulePath };
  }
  // Everything else resolves normally.
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
