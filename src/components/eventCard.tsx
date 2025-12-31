import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './eventCardStyle';
import { TouchableOpacity, Image, View, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsFavourite } from '../redux/selectors/favouritesSelectors';
import { toggleFavourite } from '../redux/slices/favouritesSlice';

type Props = {
  id: string;
  image: any;
  title: string;
  date: string;
  time?: string;
  price: string;
  city: string;
  country: string;
  tags: string[];
  liked?: boolean;

  // future use
  onLikeToggle?: (liked: boolean) => void;
};

const EventCard = ({
  id,
  image,
  title,
  date,
  time,
  city,
  country,
  price,
  tags,
  liked = false,
  onLikeToggle,
}: Props) => {
  // const [isLiked, setIsLiked] = useState(liked);

  const dispatch = useDispatch();

  const isLiked = useSelector(selectIsFavourite(id));

  const handleLikePress = () => {
    dispatch(
      toggleFavourite({
        id,
        image,
        title,
        city,
        country,
        date,
        price,
        tags,
      }),
    );
  };

  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.card}>
      <Image source={image} style={styles.image} />

      {/* Middle content */}
      <View style={styles.middle}>
        <View style={styles.row}>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          <Ionicons name="arrow-forward" size={20} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.date}>
            {date} {time && `| ${time}`}
          </Text>
          <Text style={styles.country}>
            {city} - {country}
          </Text>
        </View>

        <Text style={styles.price}>{price}</Text>

        <View style={styles.tags}>
          {tags.map((tag, index) => (
            <View key={`${tag}-${index}`} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}

          <Ionicons name="share-outline" size={20} />
          <TouchableOpacity onPress={handleLikePress}>
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              size={22}
              color={isLiked ? '#2ECC71' : '#000'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        {/* Share */}
        {/* <TouchableOpacity>
          <Ionicons name="share-outline" size={20} />
        </TouchableOpacity> */}

        {/* Like */}
        {/* <TouchableOpacity onPress={handleLikePress}>
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={22}
            color={isLiked ? '#2ECC71' : '#000'}
          />
        </TouchableOpacity> */}
      </View>
    </TouchableOpacity>
  );
};

export default EventCard;
