import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AudioPlayerScreen from './Screens/AudioScreen';

const Stack = createNativeStackNavigator();

const TitleText = [
  'A music player is a device',
  'or software application that plays audio files, letting',
  'letting you listen to digital music, podcasts, or audiobooks with controls',
  ' for play, pause, skip, and shuffle, ranging from',
  'dedicated hardware (like old MP3 players) to apps on phones and computers that manage your library and stream music. ',
];

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="MusicApp"
          component={AudioPlayerScreen}
          initialParams={{
            title: 'Audio Player',
            audioUrl: 'sample_12s.mp3',
            textLines: TitleText,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
