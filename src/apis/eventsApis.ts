import { EventApiItem, EventCardItem, EventsApiResponse } from '../types/event';

export const eventListing = async (): Promise<{
  error: string | null;
  data: EventCardItem[] | null;
}> => {
  try {
    const response = await fetch(
      'http://3.7.81.243/projects/plie-api/public/api/events-listing',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    const json: EventsApiResponse = await response.json();

    if (!json.success) {
      return { error: 'API has returned success=false', data: null };
    }

    const mappedEvents: EventCardItem[] = json.data.events.map(
      (item: EventApiItem) => ({
        id: item.event_id.toString(),
        image: {
          uri: item.event_profile_img,
        },
        title: item.event_name,
        city: item.city,
        country: item.country,
        date: item.readable_to_date
          ? `${item.readable_from_date} - ${item.readable_to_date}`
          : item.readable_from_date,
        price:
          item.event_price_from || item.event_price_to
            ? `€${item.event_price_from} - €${item.event_price_to}`
            : 'Free',
        tags: item.keywords,
      }),
    );

    return {
      error: null,
      data: mappedEvents,
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      error: 'Some error has occured',
      data: null,
    };
  }
};
