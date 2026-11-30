import { StyleSheet } from 'react-native';

const welcomeStyles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  backgroundImage: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
  },

  logoContainer: {
    marginTop: 55,
    marginLeft: 18,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    fontSize: 25,
    color: '#287A49',
  },

  bottomCard: {
    backgroundColor: '#EEF3EA',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 32,
    paddingBottom: 25,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: '#287A49',
    marginBottom: 15,
    letterSpacing: 0.3,
  },

  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: '#203B29',
    lineHeight: 43,
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    color: '#657568',
    lineHeight: 21,
    marginBottom: 27,
  },

  getStartedButton: {
    height: 52,
    backgroundColor: '#287A49',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

});

export default welcomeStyles;