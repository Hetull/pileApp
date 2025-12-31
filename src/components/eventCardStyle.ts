import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
  },
  image: {
    width: width * 0.18,
    height: width * 0.18,
    borderRadius: 10,
  },
  middle: {
    flex: 1,
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  arrow: {
    fontSize: 18,
    marginLeft: 6,
  },
  date: {
    fontSize: 12,
    color: '#2ECC71',
    marginTop: 2,
  },
  country: {
    fontSize: 12,
    color: '#98a29cff',
    marginTop: 2,
  },
  price: {
    fontSize: 12,
    marginVertical: 2,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
    justifyContent: 'space-between',
  },
  tag: {
    backgroundColor: '#F2F2F2',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 6,
    marginTop: 4,
  },
  tagText: {
    fontSize: 11,
  },
  actions: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  share: {
    fontSize: 18,
  },
  heart: {
    fontSize: 18,
  },
  activeHeart: {
    color: '#2ECC71',
  },
});
