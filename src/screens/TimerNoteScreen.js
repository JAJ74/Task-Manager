import {View, StyleSheet, Button} from 'react-native';
import React from 'react';
import CountDown from 'react-native-countdown-component';
import {TextInput} from 'react-native-gesture-handler';
import {useState, useRef} from 'react';

const TimerNoteScreen = () => {
  const [minutes, setMinute] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const countdownRef = useRef(null);
  const timerStarts = () => {
    const totalTime1 = 60 * (parseInt(minutes) || 0) + (parseInt(seconds) || 0);
    setTotalTime(totalTime1);
    setTimerRunning(true);
  };
  const timerStops = () => {
    setTimerRunning(false);
  };

  return (
    <View>
      <TextInput
        placeholder="Minutes"
        placeholderTextColor="grey"
        keyboardType="numeric"
        onChangeText={text => setMinute(text)}
        style={styles.input}
      />
      <TextInput
        placeholder="Seconds"
        placeholderTextColor="grey"
        keyboardType="numeric"
        onChangeText={text => setSeconds(text)}
        style={styles.input}
      />
      <Button title="Start" onPress={timerStarts} />
      <Button title="Stop" onPress={timerStops} />
      {timerRunning && (
        <CountDown
          ref={countdownRef}
          until={totalTime}
          size={30}
          onFinish={() => {
            alert('Finished');
            setTimerRunning(false);
          }}
          digitStyle={{backgroundColor: '#FFF'}}
          digitTxtStyle={{color: '#1CC625'}}
          timeToShow={['M', 'S']}
          timeLabels={{m: 'MM', s: 'SS'}}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    fontSize: 16,
    flex: 1,
    paddingRight: 16,
    paddingLeft: 16,
    color: 'red',
    textAlignVertical: 'top',
  },
});

export default TimerNoteScreen;
