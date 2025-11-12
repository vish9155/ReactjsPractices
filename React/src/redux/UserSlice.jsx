import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export let fetcdata = createAsyncThunk('users', async () => {
    let resp = await fetch(`https://dummyjson.com/users`)
    let respjson = await resp.json()
    console.log(respjson)
    return respjson.users
})

let initialState = {
    items: [],
    status:undefined,
    error:null
}

let UserSlice = createSlice({
    name: 'UserSlice',
    initialState,
    extraReducers: (buider) => {
        buider.addCase(fetcdata.fulfilled, (state, action) => {
            state.items=action.payload
            state.status='success'
        })
    }
})

export default UserSlice.reducer