import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  headerContainer: {
    paddingTop: 22,
    paddingHorizontal: 20,
    backgroundColor: '#EEF3EA',
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 10,
  },

  backContainer: {
    marginBottom: 8,
  },

  card: {
    flex: 1,
    backgroundColor: '#FAFCF7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 12,
    elevation: 3,
    justifyContent: 'center',
  },

  cardIcon: {
    fontSize: 38,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 6,
  },

  description: {
    color: '#657568',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 17,
  },

  section: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#52745A',
    marginBottom: 11,
    letterSpacing: 1,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  crop: {
    width: '48%',
    height: 110,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
    backgroundColor: '#FAFCF7',
  },

  selected: {
    borderColor: '#287A49',
    backgroundColor: '#E3EDDF',
  },

  cropEmoji: {
    fontSize: 44,
    marginBottom: 5,
  },

  cropName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#354739',
  },

  selectedBadge: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#287A49',
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#287A49',
    marginTop: 3,
  },

  continueButton: {
    marginTop: 7,
  },

  tipContainer: {
    marginBottom: 8,
  },

  footer: {
    backgroundColor: '#FAFCF7',
    borderTopWidth: 1,
    borderTopColor: '#DCE7D8',
  },

});

export default styles;