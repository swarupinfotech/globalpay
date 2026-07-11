import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function DashboardScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0a1628', marginBottom: 20 }}>
        Dashboard
      </Text>
      <View style={{ backgroundColor: 'white', borderRadius: 16, padding: 20, marginBottom: 12, borderWidth: 1, borderColor: '#f3f4f6' }}>
        <Text style={{ fontSize: 14, color: '#6b7280' }}>Total Revenue</Text>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#0a1628' }}>₹12,45,678</Text>
        <Text style={{ fontSize: 12, color: '#10b981' }}>+12.5% from last month</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1, backgroundColor: 'white', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#f3f4f6' }}>
          <Text style={{ fontSize: 14, color: '#6b7280' }}>Today</Text>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#0a1628' }}>₹45,890</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: 'white', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#f3f4f6' }}>
          <Text style={{ fontSize: 14, color: '#6b7280' }}>Pending</Text>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#0a1628' }}>23</Text>
        </View>
      </View>
    </View>
  );
}

function IndianPaymentScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0a1628', marginBottom: 20 }}>
        Indian Payments
      </Text>
      <View style={{ backgroundColor: 'white', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#f3f4f6' }}>
        <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8 }}>Amount (INR)</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12 }}>
          <Text style={{ fontSize: 18, color: '#6b7280', marginRight: 8 }}>₹</Text>
          <Text style={{ fontSize: 18, color: '#9ca3af' }}>0.00</Text>
        </View>
        <Text style={{ fontSize: 14, color: '#6b7280', marginTop: 16, marginBottom: 8 }}>Customer Name</Text>
        <View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12 }}>
          <Text style={{ fontSize: 16, color: '#9ca3af' }}>Enter name</Text>
        </View>
        <View style={{ backgroundColor: '#10b981', borderRadius: 12, padding: 16, marginTop: 20, alignItems: 'center' }}>
          <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Generate QR Code</Text>
        </View>
      </View>
    </View>
  );
}

function InternationalPaymentScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0a1628', marginBottom: 20 }}>
        International Payments
      </Text>
      <View style={{ backgroundColor: 'white', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#f3f4f6' }}>
        {['Credit/Debit Card', 'PayPal', 'Apple Pay', 'Google Pay'].map((method) => (
          <View key={method} style={{ flexDirection: 'row', alignItems: 'center', padding: 14, borderWidth: 1, borderColor: '#f3f4f6', borderRadius: 12, marginBottom: 8 }}>
            <View style={{ width: 40, height: 40, backgroundColor: '#f0fdf4', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Text style={{ fontSize: 18 }}>💳</Text>
            </View>
            <Text style={{ fontSize: 16, fontWeight: '500', color: '#0a1628' }}>{method}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function HistoryScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0a1628', marginBottom: 20 }}>
        Transaction History
      </Text>
      {[
        { id: 'TXN-3KX9F2', amount: '₹2,499', status: 'SUCCESS', method: 'UPI' },
        { id: 'TXN-4LM8P1', amount: '$149.99', status: 'SUCCESS', method: 'Visa' },
        { id: 'TXN-5NP7Q3', amount: '₹899', status: 'PENDING', method: 'GPay' },
      ].map((txn) => (
        <View key={txn.id} style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#f3f4f6' }}>
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#0a1628' }}>{txn.id}</Text>
            <Text style={{ fontSize: 12, color: '#6b7280' }}>{txn.method}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#0a1628' }}>{txn.amount}</Text>
            <Text style={{ fontSize: 11, color: txn.status === 'SUCCESS' ? '#10b981' : '#f59e0b' }}>{txn.status}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0a1628', marginBottom: 20 }}>
        Settings
      </Text>
      {['Profile', 'Notifications', 'Security', 'API Keys', 'About'].map((item) => (
        <View key={item} style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#f3f4f6' }}>
          <Text style={{ fontSize: 16, color: '#0a1628' }}>{item}</Text>
          <Text style={{ fontSize: 16, color: '#9ca3af' }}>›</Text>
        </View>
      ))}
    </View>
  );
}

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    Dashboard: '📊',
    Indian: '🇮🇳',
    International: '🌍',
    History: '📋',
    Settings: '⚙️',
  };
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>{icons[label] || '📱'}</Text>
      <Text style={{ fontSize: 10, color: focused ? '#10b981' : '#6b7280', marginTop: 2 }}>{label}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: 'white', borderTopWidth: 0, elevation: 10, height: 70, paddingBottom: 8 },
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Dashboard" focused={focused} /> }} />
      <Tab.Screen name="Indian" component={IndianPaymentScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Indian" focused={focused} /> }} />
      <Tab.Screen name="International" component={InternationalPaymentScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="International" focused={focused} /> }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="History" focused={focused} /> }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Settings" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
