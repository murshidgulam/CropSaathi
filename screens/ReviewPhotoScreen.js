import React from 'react';

import {
    SafeAreaView,
    View,
    Text,
    Image,
    StatusBar,
    ActivityIndicator,
    Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/screens/reviewPhotoStyles';
import BottomNavigation from '../components/BottomNavigation';

export default function ReviewPhotoScreen({
    photo,
    selectedCrop,
    setScreen,
    isPredicting,
    detectDisease,
    modelSession,
    Header,
    PrimaryButton,
    SecondaryButton,
    BackButton,
    Tip,
}) {
    function handleTabPress(tab) {
        if (tab === 'home') setScreen('home');
        if (tab === 'scan') setScreen('selectCrop');
        if (tab === 'history') setScreen('history');

        if (tab === 'profile') {
            Alert.alert('Coming Soon', 'Profile screen is coming soon!');
        }
    }

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" />

            {/* FIXED HEADER */}
            <View style={styles.headerContainer}>
                <Header />
            </View>

            {/* MAIN CONTENT */}
            <View style={styles.content}>

                <View style={styles.backContainer}>
                    <BackButton onPress={() => setScreen('photo')} />
                </View>

                <Text style={styles.heading}>
                    Review your photo
                </Text>

                <Text style={styles.subtitle}>
                    Make sure the leaf is clear and in focus.
                </Text>

                {/* SELECTED PHOTO */}
                <View style={styles.photoContainer}>
                    {photo && (
                        <Image
                            source={{ uri: photo }}
                            style={styles.previewImage}
                        />
                    )}

                    <View style={styles.photoBadge}>
                        <Ionicons
                            name="checkmark"
                            size={16}
                            color="#347B43"
                        />

                        <Text style={styles.photoBadgeText}>
                            Photo ready
                        </Text>
                    </View>
                </View>

                {/* PHOTO STATUS */}
                <View style={styles.messageContainer}>
                    <Text style={styles.messageHeading}>
                        Before you continue
                    </Text>

                    <Text style={styles.messageText}>
                        Make sure the leaf is clear and in focus.
                        Avoid direct sunlight and glare for better
                        disease detection results.
                    </Text>
                </View>

                {/* AI DETECTION BUTTON */}
                {isPredicting ? (
                    <View style={styles.loadingBox}>
                        <ActivityIndicator
                            size="large"
                            color="#347B43"
                        />

                        <Text style={styles.loadingText}>
                            Analysing your leaf photo...
                        </Text>
                    </View>
                ) : (
                    <PrimaryButton
                        title="Detect Disease"
                        onPress={detectDisease}
                        disabled={!modelSession}
                    />
                )}

                {!modelSession && !isPredicting && (
                    <Text style={styles.loadingText}>
                        Waiting for the AI model to load...
                    </Text>
                )}

                {/* CHANGE PHOTO BUTTON */}
                <View style={styles.secondaryButtonContainer}>
                    <SecondaryButton
                        title="Choose another photo"
                        onPress={() => setScreen('photo')}
                    />
                </View>

            </View>

            {/* FIXED BOTTOM NAVIGATION */}
            <View style={styles.footer}>
                <BottomNavigation
                    activeTab="scan"
                    onTabPress={handleTabPress}
                />
            </View>

        </SafeAreaView>
    );
}