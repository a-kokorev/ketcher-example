import { useEffect, useState } from 'react';
import './App.css';
import 'ketcher-react/dist/index.css';
import { StandaloneStructServiceProvider } from 'ketcher-standalone';
import { Editor } from 'ketcher-react';

function App() {
  const [provider, setProvider] = useState<any>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const func = () => {
      const p = new StandaloneStructServiceProvider();

      setProvider(p);
      setIsReady(true);
    };

    func();
  }, []);

  return (
    <>
      <h1>Ketcher</h1>
      <div style={{ width: '800px', height: '800px' }}>
        {isReady && (
          <Editor structServiceProvider={provider} staticResourcesUrl='/v2' errorHandler={msg => console.log(msg)} />
        )}
      </div>
    </>
  )
}

export default App
