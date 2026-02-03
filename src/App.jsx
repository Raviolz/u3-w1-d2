import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import LibraryNav from "./components/LibraryNav.jsx"
import LibraryFooter from "./components/LibraryFooter.jsx"
import LibraryAlert from "./components/LibraryWelcome.jsx"
import LibraryBooks from "./components/LibraryBooks.jsx"

function App() {
  return (
    <>
      <LibraryNav />
      <LibraryAlert />
      <LibraryBooks />
      <LibraryFooter />
    </>
  )
}

export default App
