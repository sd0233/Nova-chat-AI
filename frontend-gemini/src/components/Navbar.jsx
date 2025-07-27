import { FaUser } from "react-icons/fa"
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom"

const Navbar = () => {

  const { chatId } = useParams();
  const chats = useSelector(state => state.chats.value)
  const chat = chats.find(c => c.id == chatId)

  return (
    <nav className="flex justify-between items-center text-2xl">
        <span>ReactBot</span>

        <div> {chat?.name} </div>

        <div className="text-3xl">
            <FaUser />
        </div>
    </nav>
  )
}

export default Navbar