import {useState} from 'react'
import {StyleSheet,View,TextInput,Button ,Modal ,Image} from 'react-native'
import { StatusBar } from 'expo-status-bar';
function GoalInput(props){
    const [enterdGoalText,setEntredGoalText]= useState('');
      function goalInputHandler(entredText){
        setEntredGoalText(entredText)

      };
      function addGoalHandler(){
        props.onAddGoal(enterdGoalText);
        setEntredGoalText('');
      }
    return(
        <>
        <StatusBar style='auto'/>
        <Modal visible={props.visible} animationType='slide'>
        <View style={styles.inputContainer}>
                 <TextInput placeholder='your cours goal' style={styles.textInput}
                  onChangeText={goalInputHandler} value={enterdGoalText}></TextInput>
                  <View style={styles.buttonContainer}>
                    <View style={styles.button}>
                 <Button title='add goal' onPress={addGoalHandler} color="#b180f0" ></Button>
                    </View>
                     <View style={styles.button}>
                 <Button title='cancel' onPress={props.onCancel} color="#f31282" />
                 </View>
                 </View>
              </View>
              </Modal>
              </>
    );
}
export default GoalInput;
const styles= StyleSheet.create({
     inputContainer:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    padding:16,
    marginBottom:24,
    backgroundColor:'#311b6b'
  },
  textInput :{
    borderWidth:1,
    borderColor:'#cccc',
    borderRadius:16,
    width:'100%',
    backgroundColor:'#cccc',
    color:'#120438',
    padding:8,
  },
  buttonContainer :{
    flexDirection:'row',
    marginTop:16,
  },
  button:{
    width:100,
    marginHorizontal:8,
  },
});