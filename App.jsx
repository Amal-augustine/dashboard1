import Sidebar from "./dashboard/Sidebar";
import TopBar from "./dashboard/Topbar";
import StatsGrid from "./dashboard/Statcard"; 

function App() {
  return (
    <div style={{ display: "flex" }}>
      
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        <TopBar />
        
        <StatsGrid />

      </div>

    </div>
  );
}

export default App;