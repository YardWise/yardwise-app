import "dotenv/config";

export default {
  expo: {
    name: "YardWise",
    slug: "yardwise",
    version: "1.0.0",
    orientation: "portrait",

    scheme: "yardwiseapp",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    icon: "./assets/images/icon.png",

    splash: {
      image: "./assets/images/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#F9F7F2",
    },

    ios: {
      supportsTablet: true,
    },

    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/adaptive-icon.png",
        backgroundColor: "#F9F7F2",
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },

    web: {
      bundler: "metro",
      output: "static",
      favicon: "./public/favicon.ico",
    },

    plugins: [
      "expo-router",
      "expo-font",
      "expo-secure-store",
    ],

    experiments: {
      typedRoutes: true,
    },

    extra: {
      GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
    },
  },
};
