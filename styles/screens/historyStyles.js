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

  scroll: {
    flex: 1,
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },

  titleContainer: {
    marginBottom: 18,
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#203B29',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#657568',
    lineHeight: 21,
  },

  summaryCard: {
    backgroundColor: '#E3EDDF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 25,
  },

  summaryTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 8,
  },

  summaryDescription: {
    fontSize: 12,
    color: '#657568',
    lineHeight: 19,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#52745A',
    marginBottom: 13,
    letterSpacing: 0.5,
  },

  historyCard: {
    backgroundColor: '#FAFCF7',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    elevation: 1,
  },

  scanImageContainer: {
    width: 76,
    height: 86,
    borderRadius: 13,
    overflow: 'hidden',
    marginRight: 12,
  },

  scanImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  imagePlaceholder: {
    flex: 1,
    backgroundColor: '#E3EDDF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  placeholderEmoji: {
    fontSize: 32,
  },

  scanDetails: {
    flex: 1,
    justifyContent: 'center',
  },

  cropName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 5,
  },

  diseaseName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#287A49',
    marginBottom: 8,
  },

  historyConfidence: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#287A49',
    marginBottom: 5,
  },

  date: {
    fontSize: 10,
    color: '#7D8C7E',
  },

  arrowButton: {
    width: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteAction: {
    width: '100%',
    backgroundColor: '#FCEDEC',
    padding: 10,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },

  deleteActionText: {
    color: '#B94A42',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 7,
  },

  clearButton: {
    backgroundColor: '#cf160c',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 5,
    marginBottom: 12,
  },

  clearIcon: {
    marginRight: 8,
  },

  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  emptyCard: {
    backgroundColor: '#FAFCF7',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#DCE7D8',
  },

  emptyIcon: {
    fontSize: 35,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 8,
  },

  description: {
    fontSize: 13,
    color: '#657568',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 12,
  },

});

export default styles;