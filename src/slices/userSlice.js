// Import Statements.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Make HTTP POST req to login user
// Create async thunks => for asyncronous operations such as post requests.It return a thunk that helps us to identify the state of the operation by a promise.
// userCredentialsObject => part of login.js
// thunkApi => to handle errors
export const userLogin = createAsyncThunk('loginuser', async (userCredentialsObject, thunkApi) => {

    let response = await axios.post('/userApi/login', userCredentialsObject);
    let data = response.data;

    // data.message => 3types => Invalid user,Invalid password,login success.

    if (data.message === "login success") {
        //store token in local storage/session storage => global objects => devtools in console.
        // 3 methods : for localStorage/session storage => setItem(key),getItem(key),removeItem(key)
        // token is available as payload
        localStorage.setItem("token", data.payload);
        // return userobj to other components.
        return data.userObj;

    }
    if (data.message === "Invalid user" || data.message === "Invalid password") {
        return thunkApi.rejectWithValue(data)
    }

})

let userSlice = createSlice({
    name: 'user',
    initialState: {
        userObj: {},
        isError: false,
        isSuccess: false,
        isLoading: false,
        errMsg: ''
    },
    reducers: {
        // clearLoginStatus: (state) => {
        //     state.isSuccess = false;
        //     state.userObj = null;
        //     state.isError = false;
        //     state.errMsg = '';
        //     return state;
        // }
    },
    extraReducers: {
        // 3 states for promise lifecycle => fulfilled , pending, rejected state.
        // Track life cycle of primose returned by createAsyncThunk function
        [userLogin.pending]: (state, action) => {
            state.isLoading = true;
        },
        [userLogin.fulfilled]: (state, action) => {
            state.userObj = action.payload;
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = true;
            state.errMsg = ''
        },
        [userLogin.rejected]: (state, action) => {
            state.isError = true;
            state.isLoading = false;
            state.isSuccess = false;
            state.errMsg = action.payload.message;
        }
    }
})

//export action creators
export const { clearLoginStatus } = userSlice.actions;
//export reducer
export default userSlice.reducer