import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function Senha({ navigation }) {
  return (
    <View style={styles.background}>
      <StatusBar style="light" />

      <View style={styles.phone}>
        <View style={styles.card}>

          <Text style={styles.title}>Esqueceu a senha</Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu email"
            keyboardType="email-address"
          />

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Enviar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.link}>Voltar</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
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
    backgroundColor: '#f2f2f2',
    borderRadius: 40,
    padding: 20,
    justifyContent: 'center',
  },

  card: {
    width: '100%',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 5,
  },

  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 25,
  },

  button: {
    width: '100%',
    height: 45,
    backgroundColor: '#2ecc71',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  link: {
    marginTop: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  }
});