
import './App.css'
import { BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import LoginForm from './components/Login'
import SignUpForm from './components/Signup'
import { Toaster } from 'react-hot-toast'
import AdminDashboard from './pages/admin/a-dashboard'
import UserDashboard from './pages/user/u-dashboard'
import SecureRoute from './components/SecureRoute'

function App() {

  return (
    <>
    <Toaster position='top-center' reverseOrder={false}></Toaster>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={< LoginForm/>} />
        <Route path='/' element={<Navigate to="/login"/>} />
        <Route path="/signup" element={< SignUpForm/>} />

        <Route path="/adminpage" element=
          {<SecureRoute allowedRole="Admin">
            <AdminDashboard />
            </SecureRoute>
          }
        />

        <Route path="/userpage" element=
        {<SecureRoute allowedRole="User">
          <UserDashboard />
        </SecureRoute>
        } 
        />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
