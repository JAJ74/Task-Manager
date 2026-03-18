import {StyleSheet, Text, View, Button} from 'react-native';
import React from 'react';
import {useEffect, useState} from 'react';
import {HeaderComponent, MainComponent} from '../components/NoteComponent';
import DatePicker from 'react-native-date-picker';
import realm from '../../store/realm';

const EditNoteScreen = props => {
  const [newNote, setNewNote] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const {route, navigation} = props;
  const id = route.params.id;
  
  const [selectedDate1, setSelectedDate1] = useState(new Date());
  const [open, setOpen] = useState(false);

  const handleConfirm = (selectedDate) => {
    setOpen(false);
    setSelectedDate1(selectedDate);
  };
  
  const handleCancel = () => {
    setOpen(false);
  };

  const saveNote = value => {
    if (value === '') {
      alert("Note can't be empty!");
    } else {
      const allData = realm.objects('Note');
      allData.forEach(item => {
        if (item.id === id && item.note !== value) {
          realm.write(() => {
            item.note = value;
            item.date = selectedDate1.toISOString();
          });
          navigation.navigate('NoteList');
        } else if (item.id === id && item.note === value) {
          alert('Nothing changed!');
        }
      });
    }
  };

  const [dataToUpdate, setDataToUpdate] = useState([]);
  const editNote = (value, editStatus) => {
    setNewNote(value);
    setIsEdit(editStatus);
  };

  useEffect(() => {
    const data = realm.objects('Note').filtered(`id = ${id}`);
    const noteData = data.map(item => {
      return item;
    });
    setDataToUpdate(data);
  }, []);

  return (
    <View style={styles.mainContainer}>
      <HeaderComponent
        title="Edit"
        onPress={() => saveNote(isEdit ? newNote : dataToUpdate[0].note)}
      />
      {dataToUpdate.length !== 0 ? (
        <MainComponent
          date={selectedDate1}
          setDate={setSelectedDate1}
          value={isEdit ? newNote : dataToUpdate[0].note}
          onChangeText={text => editNote(text, true)}
        />
      ) : null}
    </View>
  );
};


const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
});

export default EditNoteScreen;
