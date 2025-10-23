import React from "react";
import Time from "./time"; 
import { ThemeProvider } from "./context/themeContext";
import ThemeToggle from "./components/themeToggle";
import UserList from './components/userList';

function App() {
  return (
    <ThemeProvider>
      <div style={{ textAlign: "center" }}>
        <h1>Exercice 1 : useEffect</h1>
        <Time />

        <h1 style={{ marginTop: "40px" }}>Exercice 2 : useContext</h1>
        <ThemeToggle />
      </div>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>TP - Appel API avec useEffect</h1>
        <UserList />
      </div>
    </ThemeProvider>
  );
}

export default App;
