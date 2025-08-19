import './App.css';
import ChatWindow from './ChatWindow';
import { useAuth0 } from '@auth0/auth0-react';

function App() {
  const { isLoading, isAuthenticated, error, user, loginWithRedirect, logout } = useAuth0();

  if (isLoading) 
    return <div>Loading...</div>;
  if (error)
    return <div>Error: {error.message}</div>

  if(isAuthenticated) {
    
  return (
    <>
      <button onClick={() => logout()}>logout</button>
      <div>Hello {user?.name}, how can I help you today?</div>
      <ChatWindow/>
    </>
  );
  }
  else {
    return <button onClick={() => loginWithRedirect()}>Log in</button>;
  }

}

export default App
