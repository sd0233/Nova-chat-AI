import axios from 'axios'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setUserData } from '../features/authSlice'
import { useNavigate } from 'react-router-dom'
const Login = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmitForm = async (e) => {
        e.preventDefault();

        // post req to validate user
        try {
            const res = await axios.post('http://localhost:3000/api/v1/auth/login', formData)

            alert(res.data.message);
            if (res.data.status == 'success') {
                localStorage.setItem('token', res.data.token)
                const userData = {
                    user: res.data.data,
                    token: res.data.token
                }
                dispatch(setUserData(userData))
                navigate('/new-chat')
            }
        } catch (err) {
            console.log('ERROR: ' + err.message)
        }
    }

    return (
        <div className="flex justify-center items-center h-screen">
            <form onSubmit={handleSubmitForm}>
                <h1 className="text-center text-3xl mb-4">Login Form</h1>

                <div className="mb-3">
                    <label className="text-gray-400">Enter Email</label><br />
                    <input type="email" name="email" className="text-xl border-2 rounded-lg p-2" placeholder="abc@gmail.com" onChange={handleChange} value={formData.email} />
                </div>
                <div className="mb-3">
                    <label className="text-gray-400">Enter Password</label><br />
                    <input type="password" name="password" className="text-xl border-2 rounded-lg p-2" placeholder="******" onChange={handleChange} value={formData.password} />
                </div>

                <div className="mb-3 flex justify-center">
                    <button type="submit" className="bg-cyan-500 hover:bg-cyan-600 px-4 text-xl rounded-lg cursor-pointer">Login</button>
                </div>
            </form>
        </div>
    )
}


export default Login