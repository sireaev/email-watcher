import './modal.css'
import { IssuesProvider } from './IssuesContext'
import ModalRoot from './ModalRoot'

function App() {
  return (
   <IssuesProvider>
      <ModalRoot />
    </IssuesProvider>
  )
}

export default App
