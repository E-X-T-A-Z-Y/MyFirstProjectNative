import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  Button, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Image,
  Switch,
  ActivityIndicator
} from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [isEnabled, setIsEnabled] = useState(false); // Для перемикача теми
  const [isLoading, setIsLoading] = useState(false); // Для спінера

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const handlePress = () => {
    setIsLoading(true);
    // Імітуємо завантаження 2 секунди
    setTimeout(() => {
      setIsLoading(false);
      alert(`Готово! Твій текст: ${text || 'порожньо'}`);
    }, 2000);
  };

  return (
    <ScrollView contentContainerStyle={[
      styles.scrollContainer, 
      { backgroundColor: isEnabled ? '#333' : '#f5f5f5' } // Зміна фону
    ]}>
      <View style={styles.container}>
        
        {/* Картинка, що змінюється залежно від Switch */}
        <Image 
          source={{ uri: isEnabled 
            ? 'https://reactnative.dev/img/header_logo.svg' 
            : 'https://reactnative.dev/img/tiny_logo.png' 
          }} 
          style={styles.logo} npm 
        />

        <Text style={[styles.title, { color: isEnabled ? '#fff' : '#333' }]}>
          {isEnabled ? 'Темна тема' : 'Світла тема'}
        </Text>

        {/* Перемикач */}
        <View style={styles.row}>
          <Text style={{ color: isEnabled ? '#fff' : '#000' }}>Змінити тему:</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View>
        
        <TextInput
          style={[styles.input, isEnabled && styles.inputDark]}
          placeholder="Напиши щось..."
          placeholderTextColor={isEnabled ? "#999" : "#888"}
          onChangeText={setText}
          value={text}
        />

        {/* Спінер завантаження */}
        {isLoading ? (
          <ActivityIndicator size="large" color="#007AFF" />
        ) : (
          <TouchableOpacity style={styles.customButton} onPress={handlePress}>
            <Text style={styles.buttonText}>Запустити тест</Text>
          </TouchableOpacity>
        )}

        <View style={styles.infoBox}>
          <Text style={{ color: isEnabled ? '#ccc' : '#666' }}>Статус:</Text>
          <Text style={styles.liveText}>{text || "..."}</Text>
        </View>

        <StatusBar style={isEnabled ? "light" : "dark"} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  inputDark: {
    backgroundColor: '#444',
    color: '#fff',
    borderColor: '#666',
  },
  customButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 30,
    alignItems: 'center',
  },
  liveText: {
    fontSize: 18,
    color: '#007AFF',
    marginTop: 5,
    fontWeight: 'bold',
  },
});