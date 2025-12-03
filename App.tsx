
import React, { useState } from 'react';
import KeyGenerator from './components/KeyGenerator';
import Encryptor from './components/Encryptor';
import Decryptor from './components/Decryptor';
import type { RsaKeyPair } from './types';

const App: React.FC = () => {
  const [keys, setKeys] = useState<RsaKeyPair | null>(null);

  const handleKeysGenerated = (newKeys: RsaKeyPair) => {
    setKeys(newKeys);
  };

  const publicKeyJwkString = keys?.publicKey ? JSON.stringify(keys.publicKey, null, 2) : '';
  const privateKeyJwkString = keys?.privateKey ? JSON.stringify(keys.privateKey, null, 2) : '';

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-tight">
            RSA Encryption & Decryption
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            A simple tool to generate RSA keys, encrypt, and decrypt messages directly in your browser using the Web Crypto API.
          </p>
        </header>
        
        <main className="space-y-8">
          <div className="opacity-0 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
            <KeyGenerator onKeysGenerated={handleKeysGenerated} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              <Encryptor initialPublicKey={publicKeyJwkString} />
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
              <Decryptor initialPrivateKey={privateKeyJwkString} />
            </div>
          </div>

          <footer className="text-center text-gray-500 mt-12">
            <p>&copy; {new Date().getFullYear()} RSA Tool. All operations are performed client-side.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
