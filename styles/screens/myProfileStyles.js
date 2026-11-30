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

  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#244D32',
    marginLeft: 12,
  },

  profileSection: {
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 22,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E3EDDF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  name: {
    fontSize: 23,
    fontWeight: '800',
    color: '#244D32',
  },

  phone: {
    fontSize: 14,
    color: '#657568',
    marginTop: 5,
  },

  farmCard: {
    backgroundColor: '#E3EDDF',
    borderRadius: 18,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 78,
  },

  farmDetails: {
    flex: 1,
    marginLeft: 13,
  },

  farmTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#244D32',
    marginBottom: 5,
  },

  farmSubtitle: {
    fontSize: 12,
    color: '#657568',
  },

  menuCard: {
    backgroundColor: '#FAFCF7',
    borderRadius: 16,
    paddingHorizontal: 17,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    minHeight: 66,
  },

  menuTextContainer: {
    flex: 1,
    marginLeft: 15,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#244D32',
  },

  menuSubtitle: {
    fontSize: 12,
    color: '#657568',
    marginTop: 4,
  },

});