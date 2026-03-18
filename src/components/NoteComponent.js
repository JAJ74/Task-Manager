import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Button
} from 'react-native';
import {Icon} from 'react-native-elements';
import DatePicker from 'react-native-date-picker';
import {useState} from 'react';
import realm from '../../store/realm';

export const HeaderComponent = props => {
  const { title } = props;
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity style={styles.button} {...props}>
        <Icon name="check" type="font-awesome-5" size={18} />
      </TouchableOpacity>
    </View>
  );
};

export const MainComponent = props => {
  const { date, setDate, onChangeText } = props;
  const [open, setOpen] = useState(false);
  const handleConfirm = (selectedDate) => {
    setOpen(false);
    setDate(selectedDate);
  };
  
  const handleCancel = () => {
    setOpen(false);
  };

  const formattedDate = date ? date.toDateString() : '';

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.date}>{formattedDate}</Text>
      <TextInput 
        multiline
        placeholder="Write here"
        placeholderTextColor="grey"
        style={styles.input}
        onChangeText={onChangeText} 
        {...props}
      />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Button title="Open Date Picker" onPress={() => setOpen(true)} />
        <DatePicker
          modal
          open={open}
          date={date}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerContainer: {
    padding: 8,
    backgroundColor: 'moccasin',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    padding: 8,
    fontWeight: 'bold',
  },
  button: {
    padding: 8,
  },
  date: {
    paddingTop: 16,
    paddingLeft: 16,
    color: 'grey',
  },
  input: {
    fontSize: 16,
    flex: 1,
    paddingRight: 16,
    paddingLeft: 16,
    color: 'black',
    textAlignVertical: 'top',
  },
});

