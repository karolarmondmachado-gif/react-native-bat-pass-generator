import { Image, Text, View } from 'react-native';
import { Menu } from '../components/Menu';
import { styles } from './Style';

export default function Home() {
  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/bat-logo.png')}
        style={{
          width: 180,
          height: 90,
          marginBottom: 20,
          resizeMode: 'contain',
        }}
      />

      <Text style={styles.title}>
        BAT PASS
      </Text>

      <Text style={styles.subtitle}>
        PASSWORD GENERATOR
      </Text>

      <Menu />

      <Text style={styles.footer}>
        Protect your digital identity.
      </Text>

    </View>
  );
}