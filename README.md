# iOS: Hermes crashes after a reload when a shared object outlives the old runtime

1. `npm install`
2. `npx expo run:ios --configuration Release`
3. Tap **Reload**

The app reloads, then crashes a few seconds later in `hermes::vm::HadesGC::MarkAcceptor::acceptHeap`.

This branch uses Expo SDK 58. The `sdk-59` branch is the same app on SDK 59.
