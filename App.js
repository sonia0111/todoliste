
import { useState} from 'react'
import { StyleSheet, View, FlatList , Button} from 'react-native';
import GoalItem from './components/goalItem';
import GoalInput from './components/goalInput';
export default function App() {

  const [coursGoals,setcoursGoals]=useState([])
  const [modelIsVisible, setModeIsVisible]= useState(false);
  function startAddGoalHandler(){
    setModeIsVisible(true);
  }
  function addGoalHandler(enterdGoalText){
    setcoursGoals(currentCourseGoals => [...currentCourseGoals,{text:enterdGoalText, id :Math.random().toString()},]);
    endAddGoalHandler();
  };
   function deleteGoalHandler(id){
     setcoursGoals(currentCourseGoals => {
      return currentCourseGoals.filter((goal) => goal.id !== id)
     });
   }
   function endAddGoalHandler(){
    setModeIsVisible(false);
   }
  return (
    <View style={styles.appContainer}>
      <Button title='add new goal' color='#5e0acc' onPress={startAddGoalHandler}/>
        
         <GoalInput visible={modelIsVisible} onAddGoal={addGoalHandler}  onCancel={endAddGoalHandler}/>
      <View style={styles.goalsContainer}>
      <FlatList data={coursGoals} 
                renderItem={(itemData) =>{
        return (
           <GoalItem text={itemData.item.text} onDeleteItem={deleteGoalHandler} id={itemData.item.id}/>
        )
      }}  keyExtractor={(item,index)=>{ return item.id;}}
      alwaysBounceVertical={false}  />
     
     </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer:{
    flex:1,
    padding:50,
    paddingHorizontal:16,
    backgroundColor:'#1e085a',
  },

  goalsContainer:{
    flex:5,
  },
  
});
