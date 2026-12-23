import { reloadAppAsync } from 'expo';
import { AppMetrics } from 'expo-observe';
import { Button, StyleSheet, Text, View } from 'react-native';

// A native shared object that lives as long as the process, so it outlives a reload.
const session = AppMetrics.getMainSession();

// Only makes the crash immediate. Without it, the next full garbage collection crashes.
setInterval(() => global.gc(), 1000);

// Keeps the old runtime busy, so it is still alive when the new one starts.
function block() {
  const end = Date.now() + 3000;
  while (Date.now() < end) {}
}

function reload() {
  reloadAppAsync();
  setTimeout(block, 0); // SDK 59 only starts the reload when this function returns
  block();
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Main session: {session.id}</Text>
      <Button title="Reload" onPress={reload} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
});
