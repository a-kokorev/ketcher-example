import { useEffect, useState } from 'react';
import './App.css';
import 'ketcher-react/dist/index.css';
import { StandaloneStructServiceProvider } from 'ketcher-standalone';
import { Editor } from 'ketcher-react';
import type { Ketcher } from 'ketcher-core';

declare global {
  export interface IMessage {
    eventType: string;
    data?: unknown;
  }

  export interface Window {
    isPolymerEditorTurnedOn: boolean;
    postMessage(
      message: IMessage,
      targetOrigin: string,
      transfer?: Transferable[] | undefined,
    ): void;

    ketcher?: Ketcher;
  }
}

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

  async function generateModel() {
    if(window.ketcher) {
      const molecule = await window.ketcher.getKet()
      console.log(molecule)
    } else  {
      console.log('Ketcher not initialized on window')
    }
  }

  return (
    <>
      <h1>Ketcher</h1>
      <div style={{ width: '800px', height: '800px' }}>
        <button className='topLeftTest' onClick={generateModel}>TEST</button>
        {isReady && (
          <Editor
            structServiceProvider={provider}
            staticResourcesUrl='/v2'
             errorHandler={msg => console.log(msg)}
             onInit={(ketcher: Ketcher) => {
              window.ketcher = ketcher;
              window.parent.postMessage(
                {
                  eventType: 'init',
                },
                '*',
              );
            }}
          />
        )}
      </div>
    </>
  )
}

export default App
