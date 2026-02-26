// App.js
import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaCadastro from './TelaCadastro.js';
import SenhaScreen from './senha.js'; // opcional se existir

const Stack = createNativeStackNavigator();

// componente de login separado (recebe navigation)
function LoginScreen({ navigation }) {
  return (
    <View style={styles.background}>
      <StatusBar style="light" />
      <View style={styles.phone}>
        <View style={styles.card}>
          <Ionicons name="person-circle-outline" size={90} color="#bdbdbd" style={{ marginBottom: 10 }} />
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="Digite seu email" />
          <Text style={styles.label}>Senha</Text>
          <TextInput style={styles.input} placeholder="Digite sua senha" secureTextEntry />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Logar</Text>
          </TouchableOpacity>

          {/* aqui usamos navigation.navigate */}
          <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate('TelaCadastro')}>
            <Text style={styles.buttonText}>Cadastre-se</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Senha')}>
            <Text style={styles.forgot}>esqueceu a senha</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// App principal com NavigationContainer e Stack
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="TelaCadastro" component={TelaCadastro} />
        <Stack.Screen name="Senha" component={SenhaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phone: {
    width: 280,
    height: 520,
    backgroundColor: '#fff',
    borderRadius: 40,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: 5,
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#eee',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  button: {
    width: '100%',
    height: 45,
    backgroundColor: '#2ecc71',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonSecondary: {
    width: '100%',
    height: 45,
    backgroundColor: '#58d68d',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  forgot: {
    marginTop: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  cabeca: {
    fontSize: 30,
    backgroundColor: '#9d9898'
  }
});