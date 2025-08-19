import { useEffect, useState } from 'react'
import './App.css'
import useMessageStore from './MessageStore'
import ChatMessage from './ChatMessage';
import { useAuth0 } from '@auth0/auth0-react';


function ChatWindow() {
  const [inputValue, setInputValue] = useState('');

  const { messageHistory, isLoading, error, fetchMessage } = useMessageStore();
    const {getIdTokenClaims} = useAuth0();
    const [accessToken, setAccessToken] = useState('');

    useEffect(() => {
        const fetchToken = async () => {
                try {
                    const claims = await getIdTokenClaims();
                    setAccessToken(claims?.__raw ?? "");
                }
                catch (error) {
                    console.error(`Error getting token: ${error}`)
                }
        };
        fetchToken();
    }, [getIdTokenClaims]);

  if (isLoading) return <div>Loading messages...</div>
  if (error) return <div>Error: {error}</div>

  const handleSubmit = () => { fetchMessage(inputValue, accessToken); }

  return (
    <>
        <div>
          <div className="helix-d-block helix-bg-gray-100 helix-p-4 helix-m-4 ">
            {messageHistory.filter(mh => mh.items.find(i => i.$type === "TextContent")).map(mh => {
                return (<ChatMessage message={mh.items.find(i => i.$type === "TextContent")?.text ?? ""} isUser={mh.role.label === "user"}/>)
            })}
            <div className="helix-bg-gray-200 helix-p-4 helix-m-4">
                    <form>

                    <input
                      aria-label="Input"
                      className="helix-text-input  helix-text-input--valid helix-g-col-12 helix-g-row-start-1"
                      placeholder="Enter query"
                      value={inputValue}
                      onKeyUp={(event) => {
                        if(event.key === 'Enter')
                            handleSubmit();
                      }}
                      onChange={(event) => {
                        setInputValue(event.target.value);
                      }}
                      onSubmit={handleSubmit}
                    />
                    <button onClick={handleSubmit}>Submit</button>
                    </form>
            </div>
          </div>
        </div>
    </>
  )
}

export default ChatWindow
