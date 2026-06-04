import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function RoomDetails() {
  const params = useLocalSearchParams();

  const phone = '255712345678';

  // ✅ GET DATA
  const price = params.price as string | undefined;
  const location = params.location as string | undefined;
  const description = params.description as string | undefined;
  const direction = params.direction as string | undefined;
  const images = params.images as string | undefined;

  // ✅ SAFE PARSE
  let imageList: string[] = [];

  try {
    if (images && typeof images === 'string') {
      imageList = JSON.parse(images);
    }
  } catch (error) {
    imageList = [];
  }

  // 🔥 VIEWER STATE
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <>
      <ScrollView style={styles.container}>

        {/* MAIN IMAGE */}
        <TouchableOpacity
          onPress={() => {
            setCurrentIndex(0);
            setViewerOpen(true);
          }}
        >
          <Image
            source={{
              uri:
                imageList.length > 0
                  ? imageList[0]
                  : 'https://picsum.photos/400/200',
            }}
            style={styles.mainImage}
          />
        </TouchableOpacity>

        <View style={styles.info}>
          <Text style={styles.price}>
            {price || 'Bei haijawekwa'}
          </Text>

          <Text style={styles.location}>
            {location || 'Eneo halijawekwa'}
          </Text>

          {/* GALLERY */}
          {imageList.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginTop: 10 }}
            >
              {imageList.map((img: string, index: number) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setCurrentIndex(index);
                    setViewerOpen(true);
                  }}
                >
                  <Image
                    source={{ uri: img }}
                    style={styles.thumb}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* DESCRIPTION */}
          <Text style={styles.sectionTitle}>Maelezo</Text>
          <Text style={styles.text}>
            {description || 'Hakuna maelezo yaliyowekwa'}
          </Text>

          {/* DIRECTION */}
          <Text style={styles.sectionTitle}>Maelekezo</Text>
          <Text style={styles.text}>
            {direction || 'Hakuna maelekezo yaliyowekwa'}
          </Text>

          {/* CALLS */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => Linking.openURL(`tel:${phone}`)}
            >
              <Text style={styles.btnText}>Piga Simu</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.whatsappBtn}
              onPress={() =>
                Linking.openURL(`https://wa.me/${phone}`)
              }
            >
              <Text style={styles.btnText}>WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

      {/* 🔥 FULL SCREEN IMAGE VIEWER */}
      <Modal visible={viewerOpen} transparent={true}>
        <View style={styles.modalContainer}>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentOffset={{ x: currentIndex * width, y: 0 }}
          >
            {imageList.map((img: string, index: number) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={styles.fullImage}
              />
            ))}
          </ScrollView>

          {/* CLOSE */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setViewerOpen(false)}
          >
            <Text style={{ color: 'white', fontSize: 20 }}>✕</Text>
          </TouchableOpacity>

        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f0f' },

  mainImage: { width: '100%', height: 250 },

  thumb: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 10,
  },

  fullImage: {
    width: width,
    height: '100%',
    resizeMode: 'contain',
  },

  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
  },

  closeBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
  },

  info: { padding: 15 },

  price: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  location: {
    color: 'gray',
    marginTop: 10,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
  },

  text: {
    color: '#cbd5e1',
    marginTop: 5,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  callBtn: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
  },

  whatsappBtn: {
    backgroundColor: '#22c55e',
    padding: 12,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
  },

  btnText: {
    color: 'white',
    fontWeight: 'bold',
  },
});