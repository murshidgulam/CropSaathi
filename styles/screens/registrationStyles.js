import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 40,
  },

  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    marginBottom: 28,
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#203B29',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: '#657568',
    marginBottom: 30,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#244D32',
    marginBottom: 10,
    marginTop: 20,
  },

  input: {
    height: 58,
    backgroundColor: '#FAFCF7',
    borderWidth: 1.5,
    borderColor: '#DCE7D8',
    borderRadius: 15,
    paddingHorizontal: 18,
    fontSize: 15,
    color: '#244D32',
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
    marginTop: 35,
  },

  guestButtonContainer: {
    marginTop: 15,
  },

  termsText: {
    fontSize: 12,
    color: '#657568',
    textAlign: 'center',
    marginTop: 25,
  },

  loginLink: {
    alignItems: 'center',
    paddingVertical: 10,
    marginTop: 2,
  },

  loginLinkText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#287A49',
  },

});

export default styles;