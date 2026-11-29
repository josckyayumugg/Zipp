module.exports = {
  expo: {
    name: "Ksmarting",
    scheme: "ksmartingauto",
    slug: "my-app",
    version: "1.0.4",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.ksmarting",
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      googleServicesFile:
        process.env.GOOGLE_SERVICES_JSON || "./google-services.json",
      package: "com.ksmarting",
    },
    web: {
      favicon: "./assets/favicon.png",
    },
    plugins: [
      [
        "expo-notifications",
        {
          icon: "./assets/icon.png",
          color: "#ffffff",
        },
      ],

      [
        "expo-splash-screen",
        {
          backgroundColor: "#ffffff",
          image: "./assets/splash-icon.png",
          imageWidth: 200,
        },
      ],
      [
        "expo-image-picker",
        {
          photosPermission: false,

          cameraPermission:
            "$(PRODUCT_NAME) uses your camera to take photos of your spare  parts and add them to your products and deals listings.",
          microphonePermission: false,
        },
      ],
      "expo-font",
      "expo-status-bar",
    ],
    extra: {
      eas: {
        projectId: "9bcee008-707f-4dc7-9b27-0f69d6148764",
      },
    },
  },
};
