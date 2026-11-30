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
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 20,
  },

  backContainer: {
    marginBottom: 8,
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#203B29',
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 14,
    color: '#657568',
    marginBottom: 14,
  },

  previewImage: {
    width: '100%',
    height: 150,
    borderRadius: 17,
    resizeMode: 'cover',
    marginBottom: 13,
    backgroundColor: '#E2EBDD',
  },

  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  cropName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#244D32',
  },

  statusBadge: {
    backgroundColor: '#F8E8DC',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
  },

  statusBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#A34C22',
  },

  diseaseName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#203B29',
    marginBottom: 5,
  },

  section: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#52745A',
    letterSpacing: 1,
    marginTop: 15,
    marginBottom: 10,
  },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    marginBottom: 12,
  },

  smallCard: {
    width: '48%',
    height: 100,
    backgroundColor: '#FAFCF7',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE7D8',
    padding: 14,
    elevation: 1,
  },

  guidanceCard: {
    width: '48%',
    height: 140,
    backgroundColor: '#FAFCF7',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE7D8',
    padding: 14,
    elevation: 1,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 9,
  },

  infoText: {
    fontSize: 13,
    color: '#657568',
    lineHeight: 19,
  },

  confidenceText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#287A49',
  },

  disclaimer: {
    color: '#657568',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
    marginBottom: 12,
  },

  buttonContainer: {
    marginTop: 3,
    marginBottom: 8,
  },

  footer: {
    backgroundColor: '#FAFCF7',
    borderTopWidth: 1,
    borderTopColor: '#DCE7D8',
  },

});

export default styles;