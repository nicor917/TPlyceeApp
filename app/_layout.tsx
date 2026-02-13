import { Stack } from 'expo-router';
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

export default function RootLayout() {
 const headerOptions: NativeStackNavigationOptions = {
   headerStyle: {
     backgroundColor: '#1E293B',
   },
   headerTintColor: '#FFFFFF',
   headerTitleStyle: {
     fontWeight: '700' as const,
     fontSize: 16,
   },
   headerShadowVisible: false,
 };

 return (
   <Stack>
     <Stack.Screen
       name="index"
       options={{
         title: 'Choisir un lycée',
         ...headerOptions,
         headerTitleAlign: 'center',
       }}
     />
     <Stack.Screen name="lycees-creteil" options={{ title: 'Lycées de Créteil', ...headerOptions }} />
     <Stack.Screen name="lycees-prives-idf" options={{ title: 'Lycées Privés IDF', ...headerOptions }} />
     <Stack.Screen name="types-lycees" options={{ title: 'Types de Lycées', ...headerOptions }} />
     <Stack.Screen name="emails-versailles" options={{ title: 'E-mails Versailles', ...headerOptions }} />
     <Stack.Screen name="nombre-par-academie" options={{ title: 'Lycées par Académie', ...headerOptions }} />
   </Stack>
 );
}
