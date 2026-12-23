# iOS: Hermes crashes after a reload when a shared object outlives the old runtime

1. `npm install`
2. `EXPO_USE_PRECOMPILED_MODULES=0 npx expo run:ios --configuration Release`
   (without the variable, `expo-observe` 59.0.5 fails to compile on Xcode 27.2)
3. Tap **Reload**

The app reloads, then crashes a few seconds later in `hermes::vm::HadesGC::MarkAcceptor::acceptHeap`.

This branch uses Expo SDK 59. The `main` branch is the same app on SDK 58.
