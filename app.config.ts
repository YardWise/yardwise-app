import "dotenv/config";

export default {
  expo: {
    name: "yardwise",
    slug: "yardwise",
    extra: {
      TEST_VALUE: "hello",
      GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
    }, 
  plugins: [
    "expo-secure-store"
  ]

  },
};