import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#203B29',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: '#657568',
    lineHeight: 24,
  },

  phoneNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#287A49',
    marginTop: 8,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#244D32',
    marginTop: 40,
    marginBottom: 15,
  },

  otpInput: {
    height: 65,
    backgroundColor: '#FAFCF7',
    borderWidth: 1.5,
    borderColor: '#DCE7D8',
    borderRadius: 15,
    fontSize: 25,
    fontWeight: '700',
    letterSpacing: 12,
    color: '#244D32',
  },

  verifyButtonContainer: {
    marginTop: 35,
  },

  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 30,
  },

  resendText: {
    fontSize: 14,
    color: '#657568',
  },

  resendLink: {
    fontSize: 14,
    fontWeight: '700',
    color: '#287A49',
    marginLeft: 5,
  },

  changeNumberButton: {
    alignItems: 'center',
    marginTop: 25,
    paddingVertical: 10,
  },

  changeNumberText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#287A49',
  },

  footer: {
    fontSize: 13,
    color: '#7D8C7E',
    textAlign: 'center',
    marginTop: 45,
  },

});

export default styles;