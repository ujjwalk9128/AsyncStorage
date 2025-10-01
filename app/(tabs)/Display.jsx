import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomButton from './CustomButton';
import Navigation from './Navigation';
import { useNavigation } from '@react-navigation/native';
import Header from './Header';

const Display = () => {
  const [userid, setUserid] = useState('');
  const [body, setBody] = useState('');
  const [item, setItem] = useState('');
  const [gender, setGender] = useState('');
  const [skills, setSkills] = useState('');
  const [expr, setExpr] = useState('');

  const navigation = useNavigation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userid = await AsyncStorage.getItem('userid');
        const body = await AsyncStorage.getItem('body');
        const item = await AsyncStorage.getItem('item')
        const gender = await AsyncStorage.getItem('gender');
        const skills = await AsyncStorage.getItem('skills'); //   for skills
        const expr = await AsyncStorage.getItem("expr");  // for experience

        if (userid !== null && body !== null && item !== null) {
          setUserid(JSON.parse(userid));
          setBody(JSON.parse(body));
          setItem(JSON.parse(item));
          setGender(JSON.parse(gender));
          setSkills(JSON.parse(skills));
          setExpr(JSON.parse(expr));

        } else {
          Alert.alert('No data found');
        }
      } catch (e) {

        console.log('Error fetching data', e);
        Alert.alert('Error fetching data');
      }
    };

    fetchData();
  }, []);

  const deleteData = async () => {
    try {
      await AsyncStorage.removeItem('userid');
      await AsyncStorage.removeItem('body');
      await AsyncStorage.removeItem('item');
      await AsyncStorage.removeItem('gender');
      await AsyncStorage.removeItem('skills');
      await AsyncStorage.removeItem("expr");

      setUserid('');
      setBody('');
      setItem('');
      setGender('');
      setSkills('');
      setExpr('');

      Alert.alert('Success', 'Data deleted successfully');
    } catch (e) {
      console.log('Error deleting data', e);
      Alert.alert('Error', 'Failed to delete data');
    }
  };

  const backhHandle = () => {

    navigation.navigate('Create');
  }

  // handle press to go to SplashScreen
  
  const homeHandle = () => {
    navigation.navigate('SplashScreen');
  }

  return (
    <ScrollView>
      <View style={styles.container}>

        <View style={styles.headerContainer}>
          <Header title="DISPLAY DATA" />

        </View>


        <View style={styles.cardContainer}>
          <Text style={styles.heading}>User Information</Text>
          <Text style={styles.text}>Userid: {userid}</Text>
          <Text style={styles.text}>Body: {body}</Text>
          <Text style={styles.text}>Item: {item}</Text>
          <Text style={styles.text}>Gender: {gender}</Text>
          {/* skills display in array formate  */}
          <Text style={styles.text}>
            Skills: {Object.entries(skills)
              .filter(([key, value]) => value) // only selected (true) skills
              .map(([key]) => key)
              .join(', ') || 'None'}
          </Text>

           {/*  fetch the experience through the dropdown  */}

           <Text style={styles.text}>Expr: {expr} </Text>


          <View style={styles.buttonContainer}>
            {/* delete the item or data */}

            <CustomButton
              title="Delete"
              onPress={deleteData}
              style={styles.button}
              textStyle={styles.buttonText}
            />

            {/*  another button for back navifation */}

            <CustomButton
              title="Back"
              onPress={backhHandle}
              style={styles.button}
              textStyle={styles.buttonText}
            />

            {/*   button to  go to Home screen (SplashScreen) */}

               <CustomButton
              title="Home"
              onPress={homeHandle}
              style={styles.button}
              textStyle={styles.buttonText}
            />

            
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F3F3',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    shadowRadius: 20,
    alignItems: 'center',
  },
  headerContainer: {
    marginBottom: 30,
    width: '100%',

  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#064D8F',
  },
  text: {
    fontSize: 18,
    marginVertical: 6,
    color: '#333',
  },
  buttonContainer: {

    flexDirection: 'row'


  },
  button: {
    backgroundColor: '#D9534F',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default Display;
