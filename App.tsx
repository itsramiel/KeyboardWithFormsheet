import {
  createStaticNavigation,
  StaticParamList,
  useNavigation,
} from '@react-navigation/native';
import { View, Text, Button, TextInput } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        title="Go to Settings"
        onPress={() => navigation.navigate('Settings')}
      />
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ padding: 16 }}>
      <TextInput
        placeholder="Type here"
        style={{ padding: 12, borderWidth: 1, borderColor: 'black' }}
      />
    </View>
  );
}

const RootStack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
    Settings: {
      screen: SettingsScreen,
      options: {
        presentation: 'formSheet',
        sheetAllowedDetents: 'fitToContents',
      },
    },
  },
});

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return (
    <KeyboardProvider>
      <Navigation />
    </KeyboardProvider>
  );
}
