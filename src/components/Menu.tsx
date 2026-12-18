import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './MenuStyles';

export function Menu() {

  const [password, setPassword] = useState('');

  function generatePassword() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';
    let newPassword = '';

    for (let i = 0; i < 12; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      newPassword += characters[randomIndex];
    }

    setPassword(newPassword);
  }

  async function copyPassword() {
    if (password) {
      await Clipboard.setStringAsync(password);
    }
  }

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="Sua senha"
        placeholderTextColor="#888"
        editable={false}
        value={password}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={generatePassword}
      >
        <Text style={styles.buttonText}>GERAR SENHA</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={copyPassword}
      >
        <Text style={styles.buttonText}>COPIAR SENHA</Text>
      </TouchableOpacity>

    </View>
  );
}