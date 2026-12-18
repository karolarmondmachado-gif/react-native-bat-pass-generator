import * as Clipboard from 'expo-clipboard';
import * as Crypto from 'expo-crypto';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './MenuStyles';

export function Menu() {

  const [password, setPassword] = useState('');

 function generatePassword() {
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

  let newPassword = '';

  while (newPassword.length < 12) {
    const randomBytes = Crypto.getRandomValues(new Uint8Array(12));

    for (const byte of randomBytes) {
      if (byte >= 210) continue;

      newPassword += characters[byte % characters.length];

      if (newPassword.length === 12) break;
    }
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