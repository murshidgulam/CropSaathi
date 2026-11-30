import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 35,
  },

  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    marginTop: 5,
    marginBottom: 22,
  },

  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: '#203B29',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#657568',
    marginBottom: 28,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#244D32',
    marginBottom: 10,
    marginTop: 22,
  },

  phoneInputContainer: {
    height: 58,
    backgroundColor: '#FAFCF7',
    borderWidth: 1.5,
    borderColor: '#DCE7D8',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  countryCode: {
    fontSize: 16,
    fontWeight: '700',
    color: '#244D32',
  },

  phoneDivider: {
    width: 1,
    height: 25,
    backgroundColor: '#DCE7D8',
    marginHorizontal: 14,
  },

  phoneInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#244D32',
  },

  primaryButtonContainer: {
    marginTop: 40,
  },

  registerLink: {
    alignItems: 'center',
    marginTop: 35,
    paddingVertical: 10,
  },

  registerLinkText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#287A49',
  },

  footer: {
    fontSize: 13,
    color: '#7D8C7E',
    textAlign: 'center',
    marginTop: 30,
  },

});

export default styles;