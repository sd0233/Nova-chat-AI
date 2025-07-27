import { createSlice, nanoid } from "@reduxjs/toolkit";

const messagesSlice = createSlice({
    name: 'messages',
    initialState: {
        value: []
    },

    reducers: {
        addMessage: (state, action) => {
            state.value.push({
                id: nanoid(),
                text: action.payload.text,
                time: Date.now(),
                geminiResponse: action.payload.isGeminiResponse
            })
        },
    }
})

export const { addMessage } = messagesSlice.actions

export default messagesSlice.reducer