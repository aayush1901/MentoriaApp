import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';

// Icons
import Ionicons from 'react-native-vector-icons/Ionicons';

// Types & Screens
import { UserRole, RootStackParamList } from '../types/navigation';
import RoleSelector from '../screens/onboarding/RoleSelector';
import { StudentHome } from '../screens/student/StudentHome'; 
import { SavedVideos } from '../screens/student/SavedVideos';
import { ProfileScreen } from '../screens/student/ProfileScreen';
import { TeacherDashboard } from '../screens/teacher/TeacherDashboard';
import { ScheduleClass } from '../screens/teacher/ScheduleClass';
import { TeamManagement } from '../screens/teacher/TeamManagaement'; 
import { StudentRequests } from '../screens/teacher/StudentRequests';
import { ClassroomScreen } from '../screens/classroom/ClassroomScreen';
import { P2PMesh } from '../screens/student/P2PMesh';
import { TeacherProfileInfo } from '../screens/teacher/TeacherProfileInfo';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Global Tab Bar Logic
 * Handles icons and styling for both Student and Teacher tabs
 */
const getTabBarOptions = (role: 'student' | 'teacher') => ({ route }: any) => ({
  headerStyle: {
    backgroundColor: '#FFFFFF',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTintColor: '#1A1A1A',
  headerTitleStyle: { fontWeight: 'bold' as const },
  tabBarActiveTintColor: '#007AFF',
  tabBarInactiveTintColor: '#8E8E93',
  tabBarStyle: {
    backgroundColor: '#FFFFFF',
    height: 110,
    paddingBottom: 10,
    paddingTop: 5,
    borderTopWidth: 1,
    
    borderTopColor: '#F0F0F0',
  },
  tabBarIcon: ({ focused, color, size }: { focused: boolean, color: string, size: number }) => {
    let iconName: string = 'help-outline';

    // Student Icon Mapping
    if (role === 'student') {
      if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
      else if (route.name === 'Saved') iconName = focused ? 'play-circle' : 'play-circle-outline';
      else if (route.name === 'Share') iconName = focused ? 'share-social' : 'share-social-outline';
      else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
    } 
    // Teacher Icon Mapping
    else {
      if (route.name === 'Live') iconName = focused ? 'videocam' : 'videocam-outline';
      else if (route.name === 'Schedule') iconName = focused ? 'calendar' : 'calendar-outline';
      else if (route.name === 'Requests') iconName = focused ? 'notifications' : 'notifications-outline';
      else if (route.name === 'Teams') iconName = focused ? 'people' : 'people-outline';
      else if (route.name === 'DashBoard') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
    }

    return <Ionicons name={iconName} size={size} color={color} />;
  },
});

// --- Student Interface ---
const StudentTabs = () => (
  <Tab.Navigator screenOptions={getTabBarOptions('student')}>
    <Tab.Screen name="Home" component={StudentHome} options={{ title: 'Explore' }} />
    <Tab.Screen name="Saved" component={SavedVideos} options={{ title: 'Library' }} />
    <Tab.Screen name="Share" component={P2PMesh} options={{ title: 'P2P Share' }} />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'My Account' }} />
  </Tab.Navigator>
);

// --- Teacher Interface ---
const TeacherTabs = () => (
  <Tab.Navigator screenOptions={getTabBarOptions('teacher')}>
    <Tab.Screen name="Live" component={TeacherDashboard} options={{ title: 'Live Now' }} />
    <Tab.Screen name="Schedule" component={ScheduleClass} options={{ title: 'Planner' }} />
    <Tab.Screen name="Requests" component={StudentRequests} options={{ title: 'Inquiries' }} />
    <Tab.Screen name="Teams" component={TeamManagement} options={{ title: 'My Team' }} />
    <Tab.Screen name="DashBoard" component={TeacherProfileInfo} options={{ title: 'Analytics' }} />
  </Tab.Navigator>
);

export default function AppNavigator() {
  const [userRole, setUserRole] = useState<UserRole>(null);

  return (
    // Note: NavigationContainer removed here because it's in App.tsx
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userRole === null ? (
        <Stack.Screen name="Onboarding">
          {(props) => <RoleSelector {...props} onSelectRole={(role) => setUserRole(role)} />}
        </Stack.Screen>
      ) : (
        <Stack.Group>
          <Stack.Screen name="MainTabs">
            {() => (userRole === 'student' ? <StudentTabs /> : <TeacherTabs />)}
          </Stack.Screen>
          <Stack.Screen 
            name="Classroom" 
            component={ClassroomScreen} 
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom' 
            }} 
          />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  subtext: { fontSize: 14, color: '#666', marginTop: 10 }
});