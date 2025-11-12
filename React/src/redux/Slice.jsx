import  {createSlice} from '@reduxjs/toolkit'

let initialState={
    value:0
}

let CountSlice=createSlice({
    name:"CountSlice",
    initialState,
    reducers:{
        increment:(state,action)=>{
            state.value+=1
        },
        decrement:(state,action)=>{
            state.value-=1
        }
    }
})

export  let {increment,decrement}=CountSlice.actions
export default CountSlice.reducer