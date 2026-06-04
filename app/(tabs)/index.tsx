import { Ionicons } from '@expo/vector-icons'; // NEW
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';


export default function Home() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const router = useRouter();

  // 👉 CATEGORIES ZA DAR
  const categories = [
    'All',
    'Kinondoni',
    'Ilala',
    'Temeke',
    'Ubungo',
    'Kigamboni',
    'mbezi beach',
    'tabata',
    'kimara',
    'mbweni',
    'kibamba',
    'kibaha',
    'bagamoyo',
  ];

  const loadRooms = async () => {
    const data = await AsyncStorage.getItem('rooms');
    if (data) {
      const parsed = JSON.parse(data);

      const sorted = [
        ...parsed.filter((p: any) => p.premium),
        ...parsed.filter((p: any) => !p.premium),
      ];

      setRooms(sorted);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRooms();
    }, [])
  );

  // FILTER (SEARCH + CATEGORY)
  const filteredRooms = rooms.filter((room) => {
    const matchSearch = room.location
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === 'All' ||
      room.location?.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchSearch && matchCategory;
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#eaeaea' }}>
      <ScrollView style={styles.container}>

        {/* 🔥 TOP BAR (NEW - HAJAGUSA VINGINE) */}
        <View style={styles.topBar}>
          <Text style={styles.logo}>Vyumba</Text>

          <View style={{ flexDirection: 'row' }}>
            <Ionicons name="notifications-outline" size={24} color="white" style={{ marginRight: 15 }} />
            <Ionicons name="search" size={24} color="white" />
          </View>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Tafuta eneo..."
            placeholderTextColor="gray"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        {/* 🔥 CATEGORIES */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catRow}
        >
          {categories.map((cat, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.catBtn,
                selectedCategory === cat && styles.catActive,
              ]}
            >
              <Text
                style={{
                  color: selectedCategory === cat ? 'black' : 'white',
                }}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {filteredRooms.map((room) => (
          <View key={room.id} style={styles.card}>

            {/* USER */}
            <View style={styles.userRow}>
              <Image
                source={{
                  uri: room.userImage || 'https://i.pravatar.cc/100',
                }}
                style={styles.userImg}
              />

              <Text style={styles.username}>User</Text>

              {room.premium && (
                <Text style={styles.premium}>SPONSORED</Text>
              )}
            </View>

            {/* IMAGE */}
            <Image
              source={{ uri: room.images[0] }}
              style={styles.image}
              resizeMode="cover"
            />

            {/* INFO */}
            <Text style={styles.price}>{room.price}</Text>
            <Text style={styles.loc}>{room.location}</Text>

            {/* BUTTON */}
            <TouchableOpacity
              style={styles.btn}
              onPress={() =>
                router.push({
                  pathname: '/room/[id]',
                  params: {
                    id: room.id,
                    images: JSON.stringify(room.images),
                    price: room.price,
                    location: room.location,
                    direction: room.direction,
                  },
                })
              }
            >
              <Text style={{ color: 'white' }}>Angalia</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  container: { flex: 1 },

  // 🔥 NEW TOP BAR
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  logo: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },

  searchBox: {
    padding: 10,
  },

  searchInput: {
    backgroundColor: '#ffffff',
    color: 'black',
    padding: 10,
    borderRadius: 5
  ,
  },

  catRow: {
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  catBtn: {
    backgroundColor: '#000000',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 8,
  },

  catActive: {
    backgroundColor: '#5062ea',
  },

  card: {
    marginBottom: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: '#1d1d1d',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },

  userImg: {
    width: 35,
    height: 35,
    borderRadius: 50,
    marginRight: 10,
  },

  username: {
    color: 'white',
    flex: 1,
  },

  premium: {
    color: '#22c55e',
    fontSize: 12,
  },

  image: {
    width: '100%',
    height: 220,
    borderRadius: 10,
  },

  price: {
    color: 'white',
    padding: 10,
    fontWeight: 'bold',
  },

  loc: {
    color: 'gray',
    paddingHorizontal: 10,
  },

  btn: {
    backgroundColor: '#22c55e',
    margin: 10,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
});