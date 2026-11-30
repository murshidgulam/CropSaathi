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
    paddingTop: 5,
    paddingBottom: 8,
  },

  backContainer: {
    marginBottom: 6,
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#203B29',
    marginBottom: 6,
  },

  subtitle: {
    color: '#657568',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 14,
  },

  uploadArea: {
    flex: 1,
    minHeight: 150,
    maxHeight: 300,
    backgroundColor: '#E3EDDF',
    borderRadius: 22,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#B8CCB2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    marginBottom: 14,
  },

  leafIcon: {
    marginBottom: 10,
  },

  uploadTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 8,
  },

  uploadDescription: {
    fontSize: 14,
    color: '#657568',
    lineHeight: 21,
    textAlign: 'center',
  },

  cameraButton: {
    height: 60,
    backgroundColor: '#287A49',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  galleryButton: {
    height: 60,
    backgroundColor: '#FAFCF7',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DCE7D8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  buttonIcon: {
    position: 'absolute',
    left: 20,
  },

  cameraButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  galleryButtonText: {
    color: '#287A49',
    fontSize: 16,
    fontWeight: 'bold',
  },

  tipContainer: {
    marginTop: 4,
    marginBottom: 6,
  },

  footer: {
    backgroundColor: '#FAFCF7',
    borderTopWidth: 1,
    borderTopColor: '#DCE7D8',
  },

});

export default styles;