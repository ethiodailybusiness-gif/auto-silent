import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StatusBar} from 'react-native';
import ScheduleScreen from './src/screens/ScheduleScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import {initializeNotifications} from './src/services/NotificationService';
import {startScheduleMonitoring} from './src/services/ScheduleMonitor';

const Tab = createBottomTabNavigator();

const App = () => {
  useEffect(() => {
    initializeNotifications();
    startScheduleMonitoring();
  }, []);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#6200ee" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#6200ee',
            tabBarInactiveTintColor: '#666',
            headerStyle: {backgroundColor: '#6200ee'},
            headerTintColor: '#fff',
          }}>
          <Tab.Screen
            name="Schedule"
            component={ScheduleScreen}
            options={{title: 'Class Schedule'}}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{title: 'Settings'}}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
};

export default App;
