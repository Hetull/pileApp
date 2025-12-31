import React from 'react';
import { View, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { selectFavourites } from '../../redux/selectors/favouritesSelectors';
import { styles } from '../LoginScreen/styles';
import EventCard from '../../components/eventCard';

const FavouritesScreen = () => {
  const favourites = useSelector(selectFavourites);

  return (
    <SafeAreaView style={styles.container}>
      {favourites.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 40 }}>
          No favourites yet
        </Text>
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => <EventCard {...item} />}
        />
      )}
    </SafeAreaView>
  );
};

export default FavouritesScreen;
