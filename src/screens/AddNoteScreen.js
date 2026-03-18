import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { HeaderComponent, MainComponent } from '../components/NoteComponent';
import realm from '../../store/realm';

const AddNoteScreen = ({ navigation }) => {
  const [tempNote, setTempNote] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const saveNote = newNote => {
    const allData = realm.objects('Note');
    const dataLength = allData.length;
    let lastIdFromRealm = 0;
    if (dataLength !== 0) {
      lastIdFromRealm = allData[dataLength - 1].id;
    }
    if (newNote !== '') {
      realm.write(() => {
        realm.create('Note', {
          id: dataLength === 0 ? 1 : lastIdFromRealm + 1,
          note: newNote,
          date: selectedDate.toISOString(),
        });
      });
      alert('Successfully saved your Note!');
      navigation.navigate('NoteList');
    } else {
      alert('Empty Note!');
    }
  };


  return (
    <View style={styles.mainContainer}>
      <HeaderComponent title="Create" onPress={() => saveNote(tempNote)} />
      <MainComponent
        date={selectedDate}
        setDate={setSelectedDate}
        onChangeText={text => setTempNote(text)}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
});


export default AddNoteScreen;
