/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Sound from 'react-native-sound';
import Slider from '@react-native-community/slider';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

Sound.setCategory('Playback');

const SEEK_TIME = 10; //Timings for seeking

const AudioPlayerScreen = ({ route }) => {
  const navigation = useNavigation();
  const { title, audioUrl, textLines } = route.params;

  const soundRef = useRef(null);
  const timerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    soundRef.current = new Sound(audioUrl, Sound.MAIN_BUNDLE, error => {
      if (!error) {
        setDuration(soundRef.current.getDuration());
      }
    });

    return () => {
      clearInterval(timerRef.current);
      soundRef.current?.release();
    };
  }, []);

  const togglePlay = () => {
    if (!soundRef.current) return;

    if (isPlaying) {
      soundRef.current.pause();
      clearInterval(timerRef.current);
    } else {
      soundRef.current.play(() => {
        setIsPlaying(false);
        setPosition(0);
        clearInterval(timerRef.current);
      });

      timerRef.current = setInterval(() => {
        soundRef.current.getCurrentTime(sec => setPosition(sec));
      }, 500);
    }

    setIsPlaying(!isPlaying);
  };

  const seekAudio = value => {
    soundRef.current.setCurrentTime(value);
    setPosition(value);
  };

  const seekBy = sec => {
    const newPos = Math.max(0, Math.min(position + sec, duration));
    soundRef.current.setCurrentTime(newPos);
    setPosition(newPos);
  };

  const formatTime = sec => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };
  const getRemainingTime = () => {
    const remaining = Math.max(duration - position, 0);
    return formatTime(remaining);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backBG}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={26} color="#000" />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{title}</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.textContainer}
        showsVerticalScrollIndicator={false}
      >
        {textLines.map((line, index) => (
          <Text key={index} style={styles.text}>
            {line}
          </Text>
        ))}
      </ScrollView>

      <View style={styles.player}>
        {isExpanded ? (
          <>
            <Slider
              minimumValue={0}
              maximumValue={duration}
              value={position}
              onSlidingComplete={seekAudio}
              minimumTrackTintColor="#fff"
              maximumTrackTintColor="#ffffff66"
            />

            <View style={styles.expandedTimeRow}>
              <Text style={styles.expandedTime}>{formatTime(position)}</Text>
              <Text style={styles.expandedTime}>{formatTime(duration)}</Text>
            </View>

            <View style={styles.controls}>
              <TouchableOpacity onPress={() => seekBy(-SEEK_TIME)}>
                <Icon name="play-back" size={26} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.playBtn} onPress={togglePlay}>
                <Icon
                  name={isPlaying ? 'pause' : 'play'}
                  size={32}
                  color="#0b2a4a"
                />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => seekBy(SEEK_TIME)}>
                <Icon name="play-forward" size={26} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setIsExpanded(false)}>
                <Icon name="chevron-expand-outline" size={26} color="#fff" />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.collapsedRow}>
            <TouchableOpacity style={styles.playBgBtn} onPress={togglePlay}>
              <Icon
                name={isPlaying ? 'pause' : 'play'}
                size={27}
                color="#000"
              />
            </TouchableOpacity>

            <Slider
              style={{ flex: 1, marginHorizontal: 12 }}
              minimumValue={0}
              maximumValue={duration}
              value={position}
              onSlidingComplete={seekAudio}
              minimumTrackTintColor="#fff"
              maximumTrackTintColor="#ffffff66"
            />

            <View style={styles.collapsedTimeRow}>
              <Text style={styles.collapsedTime}>-{getRemainingTime()}</Text>
            </View>

            <TouchableOpacity onPress={() => setIsExpanded(true)}>
              <Icon name="chevron-collapse-outline" size={26} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default AudioPlayerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  backBG: {
    backgroundColor: '#D3D3D3',
    borderRadius: 4,
    padding: 2,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },

  textContainer: {
    paddingHorizontal: 24,
    paddingBottom: 140,
  },

  text: {
    fontSize: 17,
    lineHeight: 30,
    textAlign: 'center',
    marginBottom: 6,
  },

  player: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0b2a4a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
  },

  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 12,
  },

  playBtn: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 50,
  },

  collapsedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  expandedTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  collapsedTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },

  expandedTime: {
    color: '#fff',
    fontSize: 12,
  },

  collapsedTime: {
    color: '#fff',
    fontSize: 10,
    marginHorizontal: 2,
  },
  playBgBtn: {
    width: 40,
    height: 40,
    borderRadius: 21,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
