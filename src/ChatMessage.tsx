import './App.css'

function ChatWindow({message, isUser}: {message: string, isUser: boolean}) {

    const color = isUser ? "DarkSlateBlue" : "CornflowerBlue";
  return (
    <div style={{backgroundColor: color}}>
        {message}
    </div>
  )
}

export default ChatWindow
