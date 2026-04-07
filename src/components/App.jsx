import { StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import AIView from "./AIView";

export default function App() {
  return (
    <PaperProvider>
      <View style={styles.screen}>
        <View style={styles.container}>
          <AIView />
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f0f2f5', // Soft grey background
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 500, // Keeps it from being too wide on desktop
    height: '90%', // Fills most of the screen height
    backgroundColor: 'white',
    // Adds a nice "Pro" shadow
    boxShadow: '0px 4px 20px rgba(0,0,0,0.1)',
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd'
  }
});