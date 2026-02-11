// screens/SuccessScreen.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SuccessScreen({ route }) {
  const { nome, email } = route.params || {};

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo2.png')}
        style={styles.logo}
      />
      <Ionicons name="checkmark-circle" size={64} color="green" style={styles.icon} />
      <Text style={styles.title}>Pedido realizado com sucesso!</Text>
      <Text style={styles.message}>
        Já estamos com a sua solicitação, <Text style={styles.bold}>{nome}</Text>.
      </Text>
      <Text style={styles.message}>
        Entraremos em contato pelo e-mail <Text style={styles.bold}>{email}</Text>.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  logo: {
    width: 230,
    height: 230,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  icon: {
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444',
    marginVertical: 4,
  },
  bold: {
    fontWeight: 'bold',
  },
});
