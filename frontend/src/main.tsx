import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { isLoggedIn } from './auth'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import AdminUsers from './pages/AdminUsers'

function PrivateRoute({ children }: { children: JSX.Element }) {
	return isLoggedIn() ? children : <Navigate to="/login" replace />
}

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/login" element={<Login />} />
				<Route path="/signup" element={<Signup />} />
				<Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
				<Route path="/admin/users" element={<PrivateRoute><AdminUsers /></PrivateRoute>} />
			</Routes>
		</BrowserRouter>
	</React.StrictMode>
)



