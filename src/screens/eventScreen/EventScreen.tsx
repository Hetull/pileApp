import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './style';
import EventCard from '../../components/eventCard';
import { EventCardItem } from '../../types/event';
import { eventListing } from '../../apis/eventsApis';

const EventScreen = () => {
  const [events, setEvents] = useState<EventCardItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);

      const { data, error } = await eventListing();

      if (data) {
        setEvents(data);
      } else {
        console.error(error);
      }

      setLoading(false);
    };

    loadEvents();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.hello}>Hello Renzo!</Text>
        <Text style={styles.sub}>Are you ready to dance?</Text>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} size="large" />
      ) : (
        <FlatList
          data={events}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <EventCard {...item} />}
        />
      )}
    </SafeAreaView>
  );
};

export default EventScreen;
