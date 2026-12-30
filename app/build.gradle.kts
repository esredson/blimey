plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.blimey"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.blimey"
        minSdk = 26
        targetSdk = 34
        versionCode = 2
        versionName = "1.1"
    }

    signingConfigs {
        // A fixed debug key, committed on purpose, so every build from GitHub
        // installs over the previous one without losing your history.
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }

    // The app itself lives in /web and is packed in as it is.
    sourceSets {
        getByName("main").assets.srcDirs("../web")
    }
}
