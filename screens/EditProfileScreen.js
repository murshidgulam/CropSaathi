import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/screens/editProfileStyles';
import BottomNavigation from '../components/BottomNavigation';
import crops from '../constants/crops';

export default function EditProfileScreen({
  userName = '',
  userPhone = '',
  profileImage = null,
  farmLocation = '',
  cropsGrown = [],
  setScreen,
  Header,
  BackButton,
  onSave,
  onPickCamera,
  onPickGallery,
}) {
  const [name, setName] = useState(userName);
  const [phone, setPhone] = useState(
    userPhone.replace(/^\+91/, '')
  );
  const [location, setLocation] = useState(farmLocation);
  const [selectedCrops, setSelectedCrops] = useState(cropsGrown);
  const [image, setImage] = useState(profileImage);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  async function chooseCamera() {
    try {
      const uri = await onPickCamera?.();
      if (uri) setImage(uri);
    } catch (error) {
      Alert.alert('Camera Error', error.message || 'Unable to open camera.');
    }
  }

  async function chooseGallery() {
    try {
      const uri = await onPickGallery?.();
      if (uri) setImage(uri);
    } catch (error) {
      Alert.alert('Gallery Error', error.message || 'Unable to open gallery.');
    }
  }

  function showPhotoOptions() {
    Alert.alert(
      'Profile Photo',
      'Choose how you want to add your photo.',
      [
        { text: 'Camera', onPress: chooseCamera },
        { text: 'Gallery', onPress: chooseGallery },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  }

  function toggleCrop(cropName) {
    setSelectedCrops((previous) =>
      previous.includes(cropName)
        ? previous.filter((item) => item !== cropName)
        : [...previous, cropName]
    );
  }

  function handleSave() {
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!cleanName) {
      Alert.alert('Missing Name', 'Please enter your full name.');
      return;
    }

    if (!/^[a-zA-Z\s.'-]{2,}$/.test(cleanName)) {
      Alert.alert('Invalid Name', 'Please enter a valid full name.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      Alert.alert('Invalid Phone', 'Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!location.trim()) {
      Alert.alert('Missing Location', 'Please enter your farm location.');
      return;
    }

    if (selectedCrops.length === 0) {
      Alert.alert('Select Crops', 'Please select at least one crop.');
      return;
    }

    onSave?.({
      userName: cleanName,
      userPhone: `+91${cleanPhone}`,
      profileImage: image,
      farmLocation: location.trim(),
      cropsGrown: selectedCrops,
    });
  }

  function handleTabPress(tab) {
    if (tab === 'home') setScreen('home');
    if (tab === 'scan') setScreen('selectCrop');
    if (tab === 'history') setScreen('history');
    if (tab === 'profile') setScreen('profile');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerContainer}>
        <Header />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.titleRow}>
          <BackButton
            title="← Back"
            onPress={() => setScreen('profile')}
          />

          <Text style={styles.heading}>Edit Profile</Text>
        </View>

        {/* PROFILE PHOTO */}
        <View style={styles.photoSection}>
          <TouchableOpacity
            style={styles.photoContainer}
            onPress={showPhotoOptions}
            activeOpacity={0.8}
          >
            {image ? (
              <Image source={{ uri: image }} style={styles.profileImage} />
            ) : (
              <Ionicons name="person" size={48} color="#287A49" />
            )}

            <View style={styles.cameraBadge}>
              <Ionicons name="camera" size={17} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={showPhotoOptions}>
            <Text style={styles.changePhotoText}>Change Profile Photo</Text>
          </TouchableOpacity>
        </View>

        {/* FULL NAME */}
        <Text style={styles.label}>Full Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#829187"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />

        {/* PHONE NUMBER */}
        <Text style={styles.label}>Mobile Number</Text>

        <View style={styles.phoneContainer}>
          <Text style={styles.countryCode}>+91</Text>

          <View style={styles.phoneDivider} />

          <TextInput
            style={styles.phoneInput}
            placeholder="Enter mobile number"
            placeholderTextColor="#829187"
            value={phone}
            onChangeText={(value) =>
              setPhone(value.replace(/\D/g, '').slice(0, 10))
            }
            keyboardType="number-pad"
            maxLength={10}
          />
        </View>

        {/* FARM LOCATION */}
        <Text style={styles.label}>Farm Location</Text>

        <View style={styles.locationContainer}>
          <Ionicons name="location-outline" size={20} color="#287A49" />

          <TextInput
            style={styles.locationInput}
            placeholder="Enter your farm location"
            placeholderTextColor="#829187"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* CROPS DROPDOWN */}
        <Text style={styles.label}>Crops Grown</Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setDropdownVisible(!dropdownVisible)}
          activeOpacity={0.8}
        >
          <Text style={styles.dropdownText}>
            {selectedCrops.length
              ? `${selectedCrops.length} crops selected`
              : 'Select your crops'}
          </Text>

          <Ionicons
            name={dropdownVisible ? 'chevron-up' : 'chevron-down'}
            size={21}
            color="#52745A"
          />
        </TouchableOpacity>

        {dropdownVisible && (
          <View style={styles.dropdownList}>
            {crops.map((crop) => {
              const selected = selectedCrops.includes(crop.name);

              return (
                <TouchableOpacity
                  key={crop.name}
                  style={[
                    styles.cropOption,
                    selected && styles.selectedCropOption,
                  ]}
                  onPress={() => toggleCrop(crop.name)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.cropEmoji}>{crop.emoji}</Text>

                  <Text style={styles.cropName}>{crop.name}</Text>

                  <Ionicons
                    name={selected ? 'checkbox' : 'square-outline'}
                    size={21}
                    color="#287A49"
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* SELECTED CROPS */}
        {selectedCrops.length > 0 && (
          <View style={styles.selectedCropsContainer}>
            {selectedCrops.map((cropName) => (
              <View key={cropName} style={styles.cropChip}>
                <Text style={styles.cropChipText}>{cropName}</Text>

                <TouchableOpacity onPress={() => toggleCrop(cropName)}>
                  <Ionicons name="close-circle" size={17} color="#287A49" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* SAVE BUTTON */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>Save Changes</Text>
          <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => setScreen('profile')}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

      </ScrollView>

      <BottomNavigation
        activeTab="profile"
        onTabPress={handleTabPress}
      />
    </SafeAreaView>
  );
}