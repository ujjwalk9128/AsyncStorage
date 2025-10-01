import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomInput from './CustomInput';
import CustomButton from './CustomButton';
import { useNavigation } from "@react-navigation/native";
import Header from './Header';
import { RadioButton } from 'react-native-paper';
import Checkbox from "expo-checkbox";
import { Dropdown } from 'react-native-element-dropdown'



const Create = () => {

    // for navigation  create a hook

    const navigation = useNavigation();

    // create  hookss and variables for accessing data from user

    const [userid, setUserid] = useState('');
    const [body, setBody] = useState('');
    const [item, setItem] = useState('');
    const [gender, setGender] = useState('');
    const [selectedValue, setSelectedValue] = useState(null);

    // skills set through checkbox
    const [skills, setSkills] = useState({
        javascript: false,
        reactNative: false,
        java: false,
        os: false
    });


    // we create the variable and store more than one value using array and object dropdown 
    // it contains 2 different things like key value pair

    const dropdownData = [
        { label: 'Fresher', value: 'fresher' },
        { label: '1 year ', value: '1yr' },
        { label: '2 year', value: '2yr' },
        { label: '3 year', value: '3yr' },

    ];

    // usesState for dropdown 

    const [expr, setExpr] = useState(null);


    // createing usseeffect that load previsioly saved data for "gender"

    useEffect(() => {
        const loadSelectedValue = async () => {
            try {
                const value = await AsyncStorage.getItem('gender');
                if (value !== null) {
                    setSelectedValue(JSON.parse(value));
                }
            } catch (error) {

                alert("error");

            }
        };

        // function for dropdown value 

        const loadDropdownValue = async () => {
            try {
                const storedExpr = await AsyncStorage.getItem("expr");
                if (storedExpr != null) {
                    setValue(JSON.parse(storedExpr));
                }
            } catch (e) {
                console.log("error occured ");
            }
        };

        loadDropdownValue();
        loadSelectedValue();
    }, []);

    // createing a function that helps to getting and storing the data from user as 

    const setData = async () => {
        try {

            if (userid.trim() !== '' && body.trim() !== '' && item.trim() !== '' && selectedValue.trim() !== '') {
         
                alert("All fields are musst be required");
               
            }
         
                // alert("All field are required");

                // cahcking the registration number musst be alphanumeric
                if (!/^[q-zA-Z0-9]+$/.test(userid)) {
                    alert(" Registraation no must be alphanumeric");
                    return;
                }


                // validation as name must be in string 

                if (!/^[A-Za-z\s]+$/.test(body)) {
                    alert("musst be string");
                    return;
                }

                // validation for checkig as course must be in string

                if (!/^[A-Zaa-z\s]+$/.test(item)) {
                    alert("course is in string");
                    return;
                }

                await AsyncStorage.setItem("userid", JSON.stringify(userid));
                await AsyncStorage.setItem("body", JSON.stringify(body));
                await AsyncStorage.setItem("item", JSON.stringify(item));
                await AsyncStorage.setItem("gender", JSON.stringify(selectedValue));
                await AsyncStorage.setItem("skills", JSON.stringify(skills))
                await AsyncStorage.setItem("expr",JSON.stringify(expr));

               alert("Data saved succesfully")


        }

        catch (e) {
            console.log("error saving data:", e);

        }

    };


    // gtting data that is stored (fettching data)

    const getData = async () => {
        try {

            const userid = await AsyncStorage.getItem("userid");
            const body = await AsyncStorage.getItem("body");
            const item = await AsyncStorage.getItem("item");
            const gender = await AsyncStorage.getItem("gender");
            const savedSkills = await AsyncStorage.getItem("skills");
            const expr = await AsyncStorage.getItem("expr");



            if (userid !== null && body !== null) {

                console.log('userid =', userid);
                console.log('body =', body);
                console.log('item =', item);
                console.log("gender=", gender);
                console.log("skills=", savedSkills ? JSON.parse(savedSkills) : {});

                navigation.navigate('Display');
            }
            else {
                console.log("No data found");
            }

        } catch (e) {
            console.log('error  occured', e);
            Alert.alert("Info", "No data found");
        }
    }

    return (

        <ScrollView>
            <View style={styles.container}>
                {/* // <Header title="CREATE"/> */}
                {/* <Footer/> */}

                <Header title="DATA INPUT" />


                <View style={styles.card}>

                    {/*  input  field for userid */}

                    <CustomInput

                        label="Reg. No"
                        value={userid}
                        placeholder="Enter Registration Number"
                        onTextChange={setUserid}

                    />

                    {/*  input  field for Body */}
                    <CustomInput

                        label="Name"
                        value={body}
                        placeholder="Enter Name"
                        onTextChange={setBody}

                    />

                    {/*  input  field for Item */}

                    <CustomInput

                        label="Course"
                        value={item}
                        placeholder="Enter Course"
                        onTextChange={setItem}

                    />



                    {/* Container for radiobutton for gender */}

                    <View style={styles.radioButtonContainer}>
                        <Text style={styles.genderHeading}> Gender</Text>
                        <RadioButton.Group onValueChange={newValue => setSelectedValue(newValue)} value={selectedValue}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 30 }}>
                                <RadioButton.Item label="Male" value="male" />
                                <RadioButton.Item label="Female" value="female" />
                            </View>
                        </RadioButton.Group>
                    </View>


                    {/* container for checkBox  */}

                    <View style={styles.checkBoxContainer}>
                        <Text style={styles.skillsText}>Skills</Text>
                        <View style={styles.section}>

                            <Checkbox
                                style={styles.checkbox}
                                value={skills.javascript}
                                onValueChange={(newValue) => setSkills(prev => ({ ...prev, javascript: newValue }))}

                            />
                            <Text style={styles.checkboxHeading}>JavaScript</Text>

                        </View>

                        <View style={styles.section}>

                            <Checkbox
                                style={styles.checkbox}
                                value={skills.reactNative}
                                onValueChange={(newValue) => setSkills(prev => ({ ...prev, reactNative: newValue }))}

                            />
                            <Text style={styles.checkboxHeading}>React Native</Text>

                        </View>

                        <View style={styles.section}>

                            <Checkbox
                                style={styles.checkbox}
                                value={skills.java}
                                onValueChange={(newValue) => setSkills(prev => ({ ...prev, java: newValue }))}

                            />
                            <Text style={styles.checkboxHeading}>Java</Text>

                        </View>

                        <View style={styles.section}>

                            <Checkbox
                                style={styles.checkbox}
                                value={skills.os}
                                onValueChange={(newValue) => setSkills(prev => ({ ...prev, os: newValue }))}

                            />
                            <Text style={styles.checkboxHeading}>Operating System</Text>

                        </View>

                    </View>

                    {/* dropdown  implementation */}

                    <View style={styles.dropdownContainer}>

                        <Text style={styles.dropdownHeading}>Experience</Text>

                        <Dropdown

                            style={styles.dropdown}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            data={dropdownData}
                            labelField="label"
                            valueField="value"
                            placeholder="select experience"
                            value={expr}
                            onChange={item => {
                                setExpr(item.value);
                            }}
                        />
                    </View>

                    {/*  container for save aand edit button t */}

                    <View style={styles.buttonContainer}>

                        <CustomButton title="SUBMIT" onPress={setData} />

                        <CustomButton title="FETCH" onPress={getData} />


                    </View>

                </View>









            </View>

        </ScrollView>



        // </View>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //backgroundColor:'red',
        //justifyContent:'space-between'
    },
    card: {
        margin: 20,
        borderRadius: 10,
        backgroundColor: '#fff',
        padding: 15

    },
    genderHeading: {
        paddingLeft: 4,
        fontWeight: 800,
        fontSize: 16,
        paddingTop: 5
    },
    radioButtonContainer: {

    },
    section: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 10,
        paddingLeft: 10
    },
    checkBoxContainer: {
        marginLeft: 10
    },
    skillsText: {
        fontSize: 16,
        fontWeight: 800

    },
    dropdownContainer: {
        padding: 15,
        gap: 5

    },

    dropdown: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 0.1,
        borderRadius: 8,
        paddingHorizontal: 18,

    },
    placeholderStyle: {
        fontSize: 16,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    dropdownHeading: {
        fontSize: 16,
        fontWeight: 600

    },
    buttonContainer: {
        flexDirection: 'row',
        //  backgroundColor:'red',
        justifyContent: 'space-evenly',
        marginTop: 18
    }
})

export default Create;
