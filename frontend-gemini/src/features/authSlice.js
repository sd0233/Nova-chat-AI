import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: 'auth',
    initialState:{
        user:{
            email: '',
        },
        token: ''
    },
    reducers:{
        setUserData: (state, action)=>{
            state = action.payload;
        },

        logout: ()=>{
            state = {
                user: {
                    email: '',
                },
                token: ''
            }
        }
    }
})

export const { setUserData, logout } = authSlice.actions
export default authSlice.reducer