import { useState, useCallback, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [length, setLength] = useState(12);
  const [numberUse, setNumberUse] = useState(true);
  const [charUse, setCharUse] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    if (numberUse) str += "0123456789";
    if (charUse) str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }
    setPassword(pass);
  }, [length, numberUse, charUse]);

  const copyPassword = () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    // Optional: Add a small toast notification here later
  };

  useEffect(() => {
    generatePassword();
  }, [length, numberUse, charUse, generatePassword]);

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Glass Card */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-8">
            <h1 className="text-4xl font-bold text-white text-center mb-8 tracking-tight">
              Password Generator
            </h1>

            {/* Password Display */}
            <div className="relative mb-6">
              <input
                type="text"
                value={password}
                readOnly
                ref={passwordRef}
                className="w-full px-6 py-4 pr-20 text-lg font-mono text-white bg-white/10 backdrop-blur-md border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 placeholder-white/50"
                placeholder="Your generated password"
              />
              <button
                onClick={copyPassword}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-4 py-2 rounded-lg transition-all duration-200 border border-white/30 cursor-pointer"
              >
                Copy
              </button>
            </div>

            {/* Controls */}
            <div className="space-y-8">
              {/* Length Slider */}
              <div className="space-y-3">
                <div className="flex justify-between text-white">
                  <label className="text-lg font-medium">Length</label>
                  <span className="bg-white/20 px-4 py-2 rounded-lg font-semibold">{length}</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={30}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer slider-thumb"
                  style={{
                    background: `linear-gradient(to right, #fff 0%, #fff ${(length - 6) / 24 * 100}%, rgba(255,255,255,0.2) ${(length - 6) / 24 * 100}%, rgba(255,255,255,0.2) 100%)`
                  }}
                />
              </div>

              {/* Checkboxes */}
              <div className="flex flex-col space-y-4">
                <label className="flex items-center space-x-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={numberUse}
                    onChange={() => setNumberUse(prev => !prev)}
                    className="w-6 h-6 text-white bg-white/20 border-white/40 rounded focus:ring-white/50 focus:ring-2 accent-white"
                  />
                  <span className="text-white text-lg font-medium">Include Numbers</span>
                </label>

                <label className="flex items-center space-x-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={charUse}
                    onChange={() => setCharUse(prev => !prev)}
                    className="w-6 h-6 text-white bg-white/20 border-white/40 rounded focus:ring-white/50 focus:ring-2 accent-white"
                  />
                  <span className="text-white text-lg font-medium">Include Special Characters</span>
                </label>
              </div>

              {/* Generate Button (optional extra) */}
              <button
                onClick={generatePassword}
                className="w-full py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold text-lg rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50"
              >
                Generate New Password
              </button>
            </div>
          </div>

          {/* Subtle credit or decoration */}
          <p className="text-center text-white/60 mt-6 text-sm">
            Secure • Random • Beautiful
          </p>
        </div>
      </div>

      {/* Custom styles for slider thumb (optional in App.css if needed) */}
      <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        .slider-thumb::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
      `}</style>
    </>
  );
}

export default App;