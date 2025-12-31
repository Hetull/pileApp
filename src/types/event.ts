export type DanceStyle = {
  ds_id: number;
  ds_name: string;
};

export type EventApiItem = {
  event_id: number;
  event_name: string;
  description: string;
  event_profile_img: string;
  event_price_from: number;
  event_price_to: number;
  readable_from_date: string;
  readable_to_date: string;
  isFavorite: number;
  city: string;
  country: string;
  keywords: string[];
  danceStyles: DanceStyle[];
};

export type EventCardItem = {
  id: string;
  image: { uri: string };
  title: string;
  city: string;
  country: string;
  date: string;
  price: string;
  tags: string[];
};

export type EventsApiResponse = {
  success: boolean;
  message: string;
  data: {
    events: EventApiItem[];
    total: number;
  };
};
