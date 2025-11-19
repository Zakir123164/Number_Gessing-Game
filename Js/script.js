let err =document.querySelector('.err')
let player_One_Input = document.querySelector('.OneInput')
let player_Tow_Input = document.querySelector('.TowInput')
let plyerOne = document.querySelector('.plyerOne')
let plyerTow = document.querySelector('.plyerTow')
let h2 = document.querySelector('.playerNo')
let result = document.querySelector('.result')


//  ------------------- player one part 


const handelSubmit = ()=>{
    if(!player_One_Input.value){
        err.innerHTML = 'this is empty'
    }else if( player_One_Input.value >10 || player_One_Input.value < 0){
      err.innerHTML = '10 er modde akta value dao'
      player_One_Input.value = ''
   }else{
       err.innerHTML = ''
      plyerOne.style = 'display:none'
       plyerTow.style = 'display:block'
       h2.innerHTML = 'player-2'
       
   }
         
}

//  ------------------------ player tow part
  const handelSearch = ()=>{
         if(!player_Tow_Input.value){
        err.innerHTML = 'this is empty'
    }else if( player_Tow_Input.value >10 || player_Tow_Input.value < 0){
      err.innerHTML = '0-10 er modde akta value dao'
      player_Tow_Input.value = ''
   }else if(player_One_Input.value== player_Tow_Input.value){
          result.innerHTML = 'player-2 win'
   }else{
       player_Tow_Input.value = ''
       result.innerHTML = 'player-1 win'
   }

  }

