import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
  },

  logo: {
    fontSize: 36,
    marginRight: 12,
  },

  brand: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#244D32',
  },

  tagline: {
    fontSize: 12,
    color: '#718274',
  },

  language: {
    marginLeft: 'auto',
    backgroundColor: '#E8EFE5',
    padding: 12,
    borderRadius: 12,
  },

  languageText: {
    color: '#315B3B',
    fontWeight: 'bold',
  },
});

export default styles;