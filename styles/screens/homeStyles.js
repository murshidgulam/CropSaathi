import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: '#EEF3EA',
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 0,
    justifyContent: 'space-between',
  },

  compactContent: {
    paddingTop: 3,
    paddingBottom: 5,
  },

  greetingContainer: {
    marginTop: 0,
    marginBottom: 12,
  },

  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#203B29',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 13,
    color: '#657568',
  },

  heroBanner: {
    height: 175,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'center',
    marginBottom: 15,
  },

  compactHero: {
    height: 145,
    marginBottom: 10,
  },

  heroImage: {
    borderRadius: 20,
  },

  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    padding: 18,
    justifyContent: 'center',
  },

  heroEyebrow: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },

  heroTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },

  heroDescription: {
    fontSize: 11,
    color: '#FFFFFF',
  },

  detectSection: {
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#244D32',
    marginBottom: 11,
  },

  detectButton: {
    height: 50,
    backgroundColor: '#287A49',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  detectIcon: {
    marginRight: 12,
  },

  detectButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  insightsCard: {
    backgroundColor: '#FAFCF7',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#DCE7D8',
    padding: 15,
    marginBottom: 13,
    elevation: 1,
  },

  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  insightsTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#244D32',
    marginLeft: 10,
  },

  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },

  insightLabel: {
    fontSize: 12,
    color: '#657568',
  },

  insightValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#287A49',
    maxWidth: '55%',
    textAlign: 'right',
  },

  divider: {
    height: 1,
    backgroundColor: '#DCE7D8',
    marginVertical: 5,
  },

  totalScans: {
    fontSize: 10,
    color: '#7D8C7E',
    marginTop: 5,
  },

  tipCard: {
    backgroundColor: '#E3EDDF',
    borderRadius: 17,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE7D8',
  },

  tipIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#FAFCF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#315D3B',
    marginBottom: 5,
  },

  tipMessage: {
    fontSize: 11,
    lineHeight: 16,
    color: '#657568',
  },

});

export default styles;