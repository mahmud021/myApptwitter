import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import { EvilIcons } from '@expo/vector-icons';

export default function TweetScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.ProfileContainer}>
                <TouchableOpacity style={styles.flexRow}>
                    <Image
                        style={styles.avatar}
                        source={{
                            uri: 'https://reactnative.dev/img/tiny_logo.png',
                        }}
                    />
                    <View>
                        <Text style={styles.tweetName}>Andre Madaan a</Text>
                        <Text style={styles.tweetHandle}>@adcmndre</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Entypo name="dots-three-vertical" size={24} color="gray"/>
                </TouchableOpacity>
            </View>

            <View style={styles.tweetContentContainer}>
                <Text style={styles.tweetContent}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius
                    asperiores, vero sapiente aperiam facere amet error itaque sint
                    ipsam repellat. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius
                    asperiores, vero sapiente aperiam facere amet error itaque sint
                    ipsam repellat.
                </Text>
            </View>

            <View style={styles.tweetEngagement}>
                <View style={[styles.flexRow]}>
                    <TouchableOpacity>
                        <EvilIcons
                            name="heart"
                            size={22}
                            color="gray"
                        />
                    </TouchableOpacity>
                    <Text style={styles.tweetEngagementNumber}>628</Text>
                    <Text style={styles.tweetEngagementLabel}>Retweets</Text>
                </View>

                <View style={[styles.flexRow, styles.ml4]}>
                    <TouchableOpacity>
                        <EvilIcons
                            name="heart"
                            size={22}
                            color="gray"
                        />
                    </TouchableOpacity>
                    <Text style={styles.tweetEngagementNumber}>37</Text>
                    <Text style={styles.tweetEngagementLabel}>Qoute tweets</Text>
                </View>

                <View style={[styles.flexRow, styles.ml4]}>
                    <TouchableOpacity>
                        <EvilIcons
                            name="heart"
                            size={22}
                            color="gray"
                        />
                    </TouchableOpacity>
                    <Text style={styles.tweetEngagementNumber}>282</Text>
                    <Text style={styles.tweetEngagementLabel}>Likes</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    avatar: {
        width: 50,
        height: 50,
        marginRight: 8,
        borderRadius: 25,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
    },
    flexRow: {
        flexDirection: 'row',
    },
    ProfileContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 10,
    },
    tweetName: {
        fontWeight: 'bold',
        color: '#222222',
    },
    tweetHandle: {
        color: 'gray',
        marginTop: 4,

    },
    tweetContentContainer: {
        paddingHorizontal: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderColor: "#e5e7eb"
    },
    tweetContent: {
        fontSize: 20,
        lineHeight: 30,
    },
    tweetEngagement: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 10,
    },

    tweetEngagementNumber: {
        fontWeight: "bold",

    },
    tweetEngagementLabel: {
        color: "gray",
        marginLeft: 6,

    },
    ml4: {
        marginLeft: 16,
    },
});