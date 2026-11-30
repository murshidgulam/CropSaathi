import { StyleSheet } from 'react-native';

export default StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 22,
  },

  scroll: {
    flex: 1,
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 25,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  heading: {
    fontSize: 23,
    fontWeight: '800',
    color: '#244D32',
    marginLeft: 12,
  },

  photoSection: {
    alignItems: 'center',
    marginBottom: 23,
  },

  photoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E3EDDF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    overflow: 'visible',
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#287A49',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#EEF3EA',
  },

  changePhotoText: {
    color: '#287A49',
    fontSize: 13,
    fontWeight: '700',
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#244D32',
    marginBottom: 8,
    marginTop: 14,
  },

  input: {
    backgroundColor: '#FAFCF7',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    borderRadius: 13,
    paddingHorizontal: 15,
    height: 52,
    fontSize: 14,
    color: '#244D32',
  },

  phoneContainer: {
    height: 52,
    backgroundColor: '#FAFCF7',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  countryCode: {
    color: '#244D32',
    fontSize: 14,
    fontWeight: '700',
  },

  phoneDivider: {
    width: 1,
    height: 23,
    backgroundColor: '#DCE7D8',
    marginHorizontal: 13,
  },

  phoneInput: {
    flex: 1,
    fontSize: 14,
    color: '#244D32',
  },

  locationContainer: {
    height: 52,
    backgroundColor: '#FAFCF7',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  locationInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#244D32',
  },

  dropdown: {
    height: 52,
    backgroundColor: '#FAFCF7',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    borderRadius: 13,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontSize: 14,
    color: '#657568',
  },

  dropdownList: {
    backgroundColor: '#FAFCF7',
    borderWidth: 1,
    borderColor: '#DCE7D8',
    borderRadius: 13,
    marginTop: 7,
    padding: 7,
  },

  cropOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 9,
  },

  selectedCropOption: {
    backgroundColor: '#E3EDDF',
  },

  cropEmoji: {
    fontSize: 21,
    marginRight: 12,
  },

  cropName: {
    flex: 1,
    fontSize: 14,
    color: '#244D32',
    fontWeight: '600',
  },

  selectedCropsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },

  cropChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3EDDF',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 7,
  },

  cropChipText: {
    color: '#244D32',
    fontSize: 12,
    fontWeight: '600',
  },

  saveButton: {
    height: 53,
    backgroundColor: '#287A49',
    borderRadius: 14,
    marginTop: 27,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  cancelButton: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  cancelButtonText: {
    color: '#657568',
    fontSize: 14,
    fontWeight: '600',
  },

});