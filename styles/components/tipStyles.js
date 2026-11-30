import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  tip: {
    flexDirection: 'row',
    backgroundColor: '#EAF2E6',
    borderRadius: 18,
    padding: 17,
    marginTop: 5,
  },

  tipEmoji: {
    fontSize: 27,
    marginRight: 13,
  },

  tipTitle: {
    fontWeight: 'bold',
    color: '#34583A',
    fontSize: 16,
    marginBottom: 5,
  },

  tipText: {
    color: '#607461',
    fontSize: 13,
    lineHeight: 20,
  },
});

export default styles;