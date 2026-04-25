import Inlinecss from './inline/inlinecss';
import Internalcss from './internal/internalcss';
import './external/external.css'; // This imports your fixed CSS file

function App() {
  return (
    <div className="App">
      <h1>My Stylings</h1>
      
      <Inlinecss />
      <Internalcss />
      
      {/* This uses the .heading class from your external file */}
      <div className="heading">
        <h2>EXTERNAL CSS</h2>
        <p>Success! This is the external styling method.</p>
      </div>
    </div>
  );
}

export default App;