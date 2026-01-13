import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";

function App() {
  const [isSignup, setIsSignup] = useState(true);

  return isSignup ? (
    <Signup switchToLogin={() => setIsSignup(false)} />
  ) : (
    <Login switchToSignup={() => setIsSignup(true)} />
  );
}

export default App;



