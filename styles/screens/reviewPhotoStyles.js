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
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 12,
  },

  backContainer: {
    marginBottom: 8,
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
    marginBottom: 18,
  },

  photoContainer: {
    width: '100%',
    height: 255,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E3EDDF',
    marginBottom: 22,
  },

  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  photoBadge: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    backgroundColor: '#FAFCF7',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  photoBadgeText: {
    color: '#315B3B',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },

  messageContainer: {
    marginBottom: 22,
  },

  messageHeading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#203B29',
    marginBottom: 8,
  },

  messageText: {
    fontSize: 14,
    color: '#657568',
    lineHeight: 21,
  },

  secondaryButtonContainer: {
    marginTop: 12,
  },

  loadingBox: {
    alignItems: 'center',
    padding: 15,
  },

  loadingText: {
    color: '#287A49',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
  },

  footer: {
    backgroundColor: '#FAFCF7',
    borderTopWidth: 1,
    borderTopColor: '#DCE7D8',
  },

});

export default styles;