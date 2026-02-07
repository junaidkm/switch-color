import { useState } from "react";

function App() {
  const [Dark, setDark] = useState(false);

  const theme = () => {
    setDark(!Dark);
  };

  const appStyle = {
    height: "100vh",
    backgroundColor: Dark ? "#121212" : "#ffffff",
    color: Dark ? "#ffffff" : "#000000",
    
  };

  return (
    <div style={appStyle}>
      <button onClick={theme}>
        Switch theme
      </button>
    </div>
  );
}

export default App;
