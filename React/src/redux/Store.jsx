import {configureStore} from '@reduxjs/toolkit'
import CountReducer from './Slice'
import UserReducer from './UserSlice'
let Store=configureStore({
    reducer:{
        count:CountReducer,
        user:UserReducer
    }
})


export default Store
