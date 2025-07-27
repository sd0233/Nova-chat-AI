import { useState } from 'react';
import { useId } from 'react'
import { IoSend } from "react-icons/io5";
import { GoogleGenAI } from "@google/genai";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { addMessage } from '../features/messagesSlice';
import { marked } from 'marked';
import { useEffect } from 'react';
import axios from 'axios';
import { createNewChat, setChats } from '../features/chatSlice';

const DisplayMessages = () => {

    const newId = useId();
    const [formData, setFormData] = useState({
        userInput: ''
    })

    const token = useSelector(state => state.auth.token);
    const user = useSelector(state => state.auth.user);
    const dispatch = useDispatch();

    useEffect(() => {
        const getChatsofUser = async () => {
            let config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
            try {
                const res = await axios.get('http://localhost:3000/api/v1/chat/get-chats', config);
                if (res.data.status == 'success') {
                    dispatch(setChats(res.data.data));
                }
            } catch (err) {
                console.log('ERROR: ' + err.message)
            }
        }
        getChatsofUser();
    }, [])

    const messages = useSelector(state => state.messages.value);
    const userName = useSelector(state => state.auth.user.name);

    const [isLoading, setIsLoading] = useState(false);

    const GEMINI_API_KEY = "AIzaSyBo0LJ19qdChVKpkoFframmQCCHkJCuA8I";

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

    async function getGeminiResponse(question) {
        setIsLoading(true);
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: question,
        });

        const parsedResponse = await marked.parse(response.text)

        dispatch(addMessage({
            text: parsedResponse,
            isGeminiResponse: true
        }))

        setIsLoading(false);

    }

    const createNewChatinDB = async (name) => {
        let config = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

        let data = {
            name,
            userId: user._id
        }

        try {
            const res = await axios.post('http://localhost:3000/api/v1/chat/create-chat', data, config);

            if (res.data.status == 'success') {
                return res.data.data;
            }
        } catch (err) {
            console.log('ERROR: ' + err.message)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.userInput == '') return;

        dispatch(addMessage({
            text: formData.userInput,
            isGeminiResponse: false
        }))

        const newChatObj = createNewChatinDB(formData.userInput.substring(0, 15))

        const chatData = {
            id: newChatObj._id,
            name:newChatObj.name
        }

        dispatch(createNewChat(chatData))

        // req to gemini
        getGeminiResponse(formData.userInput)
        setFormData({ userInput: '' })
    }

    return (
        <div className='flex flex-col h-full'>
            <div className='h-4/5 max-h-4/5 w-4/5 mx-auto overflow-y-scroll mb-5 flex items-center justify-center flex-col'>
                {
                    messages.length > 0 ?
                        messages.map(msg => {
                            return (
                                <div
                                    key={msg.id}
                                    className={`p-8 mb-2 text-xl ${msg.geminiResponse ? '' : 'text-end'}`}
                                    dangerouslySetInnerHTML={{ __html: msg.text }}
                                />
                            );
                        })
                        :
                        <h2 className="text-center text-3xl font-semibold multicolor-text">Hello, {userName}</h2>
                }




                {isLoading && (<h2 className="text-2xl">Loading...</h2>)}
            </div>

            <form className='flex items-center gap-4 w-3/4 mx-auto' onSubmit={handleSubmit}>
                <input type="text" name="userInput" id={newId} className='text-xl border-2 w-full p-2 rounded-lg' placeholder='Ask Gemini'
                    onChange={(e) => setFormData({
                        userInput: e.target.value
                    })}
                    value={formData.userInput} />

                <button type='submit' className='text-2xl cursor-pointer'>
                    <IoSend />
                </button>
            </form>
        </div>
    )
}

export default DisplayMessages