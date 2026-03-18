// import {
//   TouchableOpacity,
//   StyleSheet,
//   View,
//   Text,
//   TextInput,
// } from 'react-native';
// import {Icon} from 'react-native-elements';
// import React from 'react';
// import {useState, useEffect} from 'react';
// import realm from '../../store/realm';
// import {FlatList} from 'react-native-gesture-handler';
// import {CheckBox} from 'react-native-elements';

// const dateFormat = date => {
//   const months = [
//     'January',
//     'February',
//     'March',
//     'April',
//     'May',
//     'June',
//     'July',
//     'August',
//     'September',
//     'October',
//     'November',
//     'December',
//   ];
//   const NoteDate = new Date(date);
//   const dateOnly = NoteDate.getDate();
//   const monthOnly = NoteDate.getMonth();
//   const yearOnly = NoteDate.getFullYear();
//   return months[monthOnly] + ' ' + dateOnly + ', ' + yearOnly;
// };

// const NoteListScreen = props => {
//   const [data, setData] = useState([]);
//   const [searchText, setSearchText] = useState('');
//   const {navigation} = props;
//   const [isEdit, setIsEdit] = useState(false);

//   useEffect(() => {
//     const NoteListPage = navigation.addListener('focus', () => {
//       const Notes = realm.objects('Note').sorted('date', false); // Sort by date in descending order
//       const newData = Notes.map(item => {
//         item.checkedStatus = false;
//         return item;
//       });
//       setData(newData);
//       setSearchText('');
//     });
//     return NoteListPage;
//   }, [navigation]);
  
//   const setCheckBox = (id, status) => {
//     const newData = data.map(item => {
//       if (item.id === id) {
//         item.checkedStatus = !status;
//       }
//       return item;
//     });
//     setData(newData);
//   };

//   const removeNotes = () => {
//     const checkTrue = [];
//     data.forEach(item => {
//       if (item.checkedStatus) {
//         checkTrue.push(item.id);
//       }
//     });
//     if (checkTrue.length !== 0) {
//       realm.write(() => {
//         for (let i = 0; i < checkTrue.length; i++) {
//           const data = realm.objects('Note').filtered(`id = ${checkTrue[i]}`);
//           realm.delete(data);
//         }
//       });
//       const collect = realm.objects('Note').sorted('date', true);
//       const newData = collect.map(item => {
//         item.checkedStatus = false;
//         return item;
//       });
//       setData(newData);
//       setIsEdit(false);
//     } else {
//       alert('Nothing to remove!');
//     }
//   };

//   return (
//     <View style={styles.mainContainer}>
//       <View style={styles.headerContainer}>
//         <View style={styles.buttonContainer}>
//           <TouchableOpacity
//             style={styles.addButton}
//             onPress={() => navigation.navigate('CreateNote')}>
//             <Icon name="plus" type="antdesign" size={14} color="white" />
//           </TouchableOpacity>
//         </View>
//         <View style={styles.buttonContainer}>
//           <TouchableOpacity
//             style={styles.timeButton}
//             onPress={() => navigation.navigate('Timer')}>
//             <Icon name="clockcircle" type="antdesign" size={14} color="white" />
//           </TouchableOpacity>
//         </View>
//         <Text style={styles.headerTitle}>Your Tasks</Text>
//       </View>
//       {data.length !== 0 ? (
//         <TouchableOpacity
//           style={styles.editButton} 
//           onPress={() => setIsEdit(!isEdit)}>
//           {isEdit ? <Text>Cancel</Text> : <Text>Edit</Text>}
//         </TouchableOpacity>
//       ) : null}
//       <FlatList
//         contentContainerStyle={styles.flatListContainer}
//         data={data}
//         keyExtractor={item => item.id.toString()}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps={'handled'}
//         renderItem={({item}) => {
//           return (
//             <View style={styles.mainDataContainer}>
//               <TouchableOpacity
//                 style={styles.NoteButton}
//                 onPress={() => navigation.navigate('EditNote', {id: item.id})}>
//                 <View style={styles.NoteContainer}>
//                   <Text style={styles.NoteText}>{item.note}</Text>
//                 </View>
//                 <Text style={styles.dateText}>{item.date}</Text>
//               </TouchableOpacity>
//               {isEdit ? (
//                 <CheckBox
//                   size={20}
//                   containerStyle={styles.checkBox}
//                   onPress={() => setCheckBox(item.id, item.checkedStatus)}
//                   checked={item.checkedStatus}
//                 />
//               ) : null}
//             </View>
//           );
//         }}
//       />
//       {isEdit ? (
//         <TouchableOpacity
//           style={styles.deleteButton}
//           onPress={() => removeNotes()}>
//           <Icon name="delete" type="antdesign" size={20} color="white" />
//           <View style={styles.containerDeleteText}>
//             <Text style={styles.deleteText}>Delete</Text>
//           </View>
//         </TouchableOpacity>
//       ) : null}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   mainContainer: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   headerContainer: {
//     padding: 8,
//     backgroundColor: 'moccasin',
//     justifyContent: 'center',
//     alignItems: 'center',
//     flexDirection: 'row',
//   },
//   headerTitle: {
//     fontSize: 20,
//     padding: 8,
//     fontWeight: 'bold',
//   },
//   buttonContainer: {
//     position: 'absolute',
//     left: 16,
//   },
//   addButton: {
//     backgroundColor: 'pink',
//     padding: 16,
//     borderRadius: 100,
//   },
//   timeButton: {
//     backgroundColor: 'lightgreen',
//     padding: 16,
//     marginLeft: 50,
//     borderRadius: 100,
//   },
//   deleteButton: {
//     backgroundColor: 'red',
//     padding: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   containerDeleteText: {
//     marginLeft: 8,
//   },
//   deleteText: {
//     color: 'white',
//   },
//   flatListContainer: {
//     padding: 8,
//   },
//   checkBox: {
//     paddingRight: 0,
//     paddingLeft: 0,
//   },
//   mainDataContainer: {
//     margin: 8,
//     backgroundColor: 'whitesmoke',
//     borderRadius: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   NoteButton: {
//     display: 'flex',
//     padding: 8,
//     margin: 8,
//   },
//   NoteContainer: {
//     maxHeight: 40,
//     marginBottom: 10,
//   },
//   editButton: {
//     position: 'absolute',
//     padding: 16,
//     right: 8,
//   },
//   NoteText: {
//     textAlign: 'justify',
//   },
//   dateText: {
//     fontSize: 12,
//   },
//   searchBox: {
//     flexDirection: 'row',
//     borderWidth: 1,
//     margin: 8,
//     borderRadius: 10,
//     flex: 1,
//     alignItems: 'center',
//   },
//   searchIcon: {
//     padding: 8,
//     paddingRight: 0,
//   },
//   searchInput: {
//     height: 40,
//     padding: 8,
//     flex: 1,
//     color: 'black',
//   },
// });

// export default NoteListScreen;

import {
  TouchableOpacity,
  StyleSheet,
  View,
  Text,
  TextInput,
} from 'react-native';
import {Icon} from 'react-native-elements';
import React from 'react';
import {useState, useEffect} from 'react';
import realm from '../../store/realm';
import {FlatList} from 'react-native-gesture-handler';
import {CheckBox} from 'react-native-elements';

const dateFormat = date => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const NoteDate = new Date(date);
  const dateOnly = NoteDate.getDate();
  const monthOnly = NoteDate.getMonth();
  const yearOnly = NoteDate.getFullYear();
  return months[monthOnly] + ' ' + dateOnly + ', ' + yearOnly;
};

const NoteListScreen = props => {
  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const {navigation} = props;
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    const NoteListPage = navigation.addListener('focus', () => {
      const Notes = realm.objects('Note').sorted('date', false); // Sort by date in descending order
      const newData = Notes.map(item => {
        item.checkedStatus = false;
        return item;
      });
      setData(newData);
      setSearchText('');
    });
    return NoteListPage;
  }, [navigation]);
  
  const setCheckBox = (id, status) => {
    const newData = data.map(item => {
      if (item.id === id) {
        item.checkedStatus = !status;
      }
      return item;
    });
    setData(newData);
  };

  const removeNotes = () => {
    const checkTrue = [];
    data.forEach(item => {
      if (item.checkedStatus) {
        checkTrue.push(item.id);
      }
    });
    if (checkTrue.length !== 0) {
      realm.write(() => {
        for (let i = 0; i < checkTrue.length; i++) {
          const data = realm.objects('Note').filtered(`id = ${checkTrue[i]}`);
          realm.delete(data);
        }
      });
      const collect = realm.objects('Note').sorted('date', false); // Sort by date in descending order
      const newData = collect.map(item => {
        item.checkedStatus = false;
        return item;
      });
      setData(newData);
      setIsEdit(false);
    } else {
      alert('Nothing to remove!');
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('CreateNote')}>
            <Icon name="plus" type="antdesign" size={14} color="white" />
          </TouchableOpacity>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => navigation.navigate('Timer')}>
            <Icon name="clockcircle" type="antdesign" size={14} color="white" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerTitle}>Your Tasks</Text>
      </View>
      {data.length !== 0 ? (
        <TouchableOpacity
          style={styles.editButton} 
          onPress={() => setIsEdit(!isEdit)}>
          {isEdit ? <Text>Cancel</Text> : <Text>Edit</Text>}
        </TouchableOpacity>
      ) : null}
      <FlatList
        contentContainerStyle={styles.flatListContainer}
        data={data}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}
        renderItem={({item}) => {
          return (
            <View style={styles.mainDataContainer}>
              <TouchableOpacity
                style={styles.NoteButton}
                onPress={() => navigation.navigate('EditNote', {id: item.id})}>
                <View style={styles.NoteContainer}>
                  <Text style={styles.NoteText}>{item.note}</Text>
                </View>
                <Text style={styles.dateText}>{item.date}</Text>
              </TouchableOpacity>
              {isEdit ? (
                <CheckBox
                  size={20}
                  containerStyle={styles.checkBox}
                  onPress={() => setCheckBox(item.id, item.checkedStatus)}
                  checked={item.checkedStatus}
                />
              ) : null}
            </View>
          );
        }}
      />
      {isEdit ? (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => removeNotes()}>
          <Icon name="delete" type="antdesign" size={20} color="white" />
          <View style={styles.containerDeleteText}>
            <Text style={styles.deleteText}>Delete</Text>
          </View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  headerContainer: {
    padding: 8,
    backgroundColor: 'moccasin',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  headerTitle: {
    fontSize: 20,
    padding: 8,
    fontWeight: 'bold',
  },
  buttonContainer: {
    position: 'absolute',
    left: 16,
  },
  addButton: {
    backgroundColor: 'pink',
    padding: 16,
    borderRadius: 100,
  },
  timeButton: {
    backgroundColor: 'lightgreen',
    padding: 16,
    marginLeft: 50,
    borderRadius: 100,
  },
  deleteButton: {
    backgroundColor: 'red',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerDeleteText: {
    marginLeft: 8,
  },
  deleteText: {
    color: 'white',
  },
  flatListContainer: {
    padding: 8,
  },
  checkBox: {
    paddingRight: 0,
    paddingLeft: 0,
  },
  mainDataContainer: {
    margin: 8,
    backgroundColor: 'whitesmoke',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  NoteButton: {
    display: 'flex',
    padding: 8,
    margin: 8,
  },
  NoteContainer: {
    maxHeight: 40,
    marginBottom: 10,
  },
  editButton: {
    position: 'absolute',
    padding: 16,
    right: 8,
  },
  NoteText: {
    textAlign: 'justify',
  },
  dateText: {
    fontSize: 12,
  },
  searchBox: {
    flexDirection: 'row',
    borderWidth: 1,
    margin: 8,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  searchIcon: {
    padding: 8,
    paddingRight: 0,
  },
  searchInput: {
    height: 40,
    padding: 8,
    flex: 1,
    color: 'black',
  },
});

export default NoteListScreen;
