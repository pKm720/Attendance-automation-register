import { useState } from "react";
import AttendanceSheet from "./AttendanceSheet";
import Login from "./Login";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return loggedIn ? (
    <AttendanceSheet />
  ) : (
    <Login onLogin={() => setLoggedIn(true)} />
  );
}

export default App;
