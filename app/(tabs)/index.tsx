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

  const handleProfilePress = async () => {
  const user = await AsyncStorage.getItem('user');

  if (user) {
    router.push('/profile');
  } else {
    router.push('/auth/login');
  }
};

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

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="black"
              style={{ marginRight: 15 }}
            />

           <TouchableOpacity onPress={() => router.push('/profile')}>
  <Ionicons name="person-circle-outline" size={40} color="black" />
</TouchableOpacity>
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
  <TouchableOpacity
    key={room.id}
    style={styles.card}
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
    <Image
      source={{ uri: room.images[0] }}
      style={styles.image}
      resizeMode="cover"
    />

    <View style={{ padding: 10 }}>
      <Text
        style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111',
          marginBottom: 5,
        }}
      >
        {room.location}
      </Text>

      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#0f9d94',
        }}
      >
        TZS= {room.price}
      </Text>

      <Text
        style={{
          color: '#0f9d94',
          fontWeight: 'bold',
          marginTop: 4,
        }}
      >
        kipo wazi
      </Text>

      <Text
        style={{
          color: '#000',
          marginTop: 10,
          fontWeight: '600',
        }}
      >
        bonfya kioo kukitazama zaidi
      </Text>
    </View>
  </TouchableOpacity>
))}
      </ScrollView>
    </SafeAreaView>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  container: { flex: 1 },

  // 🔥 NEW TOP BAR
 card: {
  backgroundColor: '#fff',
  marginHorizontal: 12,
  marginBottom: 18,
  borderRadius: 10,
  padding: 10,
},

roomRow: {
  flexDirection: 'row',
},

image: {
  width: 150,
  height: 120,
  borderRadius: 8,
},

infoBox: {
  flex: 1,
  paddingLeft: 12,
},

locationText: {
  fontSize: 18,
  fontWeight: '700',
  color: '#555',
},

priceText: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#0f9b96',
},

statusText: {
  color: '#0f9b96',
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 10,
},

btnRow: {
  flexDirection: 'row',
  gap: 8,
},

callBtn: {
  backgroundColor: '#173f8a',
  paddingHorizontal: 12,
  paddingVertical: 10,
  borderRadius: 6,
},

btnText: {
  color: '#fff',
  fontWeight: '600',
},

moreText: {
  marginTop: 8,
  fontWeight: 'bold',
  fontSize: 16,
  color: '#000',
},

btn: {
  backgroundColor: '#0f9b96',
  paddingVertical: 10,
  paddingHorizontal: 16,
  borderRadius: 6,
  alignItems: 'center',
  marginTop: 10,
},

userRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
},

userImg: {
  width: 40,
  height: 40,
  borderRadius: 20,
  marginRight: 10,
},

username: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
  flex: 1,
},

premium: {
  backgroundColor: '#ff6b35',
  color: 'white',
  fontSize: 12,
  fontWeight: 'bold',
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 4,
},

topBar: {
  backgroundColor: '#0f9b96',
  paddingHorizontal: 16,
  paddingVertical: 12,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},

logo: {
  fontSize: 24,
  fontWeight: 'bold',
  color: 'white',
},

searchBox: {
  marginHorizontal: 12,
  marginVertical: 12,
},

searchInput: {
  backgroundColor: 'white',
  paddingHorizontal: 12,
  paddingVertical: 10,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: '#ddd',
  color: '#333',
},

catRow: {
  paddingHorizontal: 12,
  marginBottom: 12,
},

catBtn: {
  backgroundColor: '#555',
  paddingHorizontal: 12,
  paddingVertical: 8,
  borderRadius: 20,
  marginRight: 8,
},

catActive: {
  backgroundColor: '#0f9b96',
},
});


