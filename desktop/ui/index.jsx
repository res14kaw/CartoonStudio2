import {createRoot} from 'react-dom/client';
import ObsidianStudioWorkspace from '../../src/app/obsidian-studio.jsx';
import {StudioErrorBoundary} from '../../src/app/diagnostics-panel.jsx';
import '../../src/app/globals.css';
import '../../src/app/workflow.css';
import '../../src/app/obsidian-studio.css';

function CartoonStudioShell() {
  return <main style={{display:'flex',flexDirection:'column',height:'100vh',minHeight:0}}>
    <StudioErrorBoundary><ObsidianStudioWorkspace/></StudioErrorBoundary>
  </main>;
}

createRoot(document.getElementById('root')).render(<CartoonStudioShell/>);
