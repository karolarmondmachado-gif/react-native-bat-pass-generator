import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    color: '#FFD700',
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: 5,
    textAlign: 'center',
  },

  subtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    letterSpacing: 4,
    marginBottom: 40,
    textAlign: 'center',
  },

  footer: {
    color: '#888888',
    fontSize: 12,
    marginTop: 40,
    textAlign: 'center',
  },
});