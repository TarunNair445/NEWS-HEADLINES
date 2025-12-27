import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api, setToken } from '../api/client';
import { decodeJWT, setRole } from '../auth';

export default function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState<string | null>(null);
	const navigate = useNavigate();

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		try {
			const res = await api.post('/auth/login', { email, password });
			const token = res.data.token;
			setToken(token);
			// Decode JWT to extract role
			const decoded = decodeJWT(token);
			if (decoded?.role) {
				setRole(decoded.role as 'user' | 'admin');
			}
			navigate('/');
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Login failed');
		}
	}

	return (
		<div style={{
			minHeight: '100vh',
			background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			padding: '20px'
		}}>
			<div style={{
				background: 'white',
				borderRadius: '16px',
				boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
				padding: '40px',
				width: '100%',
				maxWidth: '420px'
			}}>
				{/* Header */}
				<div style={{
					textAlign: 'center',
					marginBottom: '30px'
				}}>
					<h1 style={{
						margin: '0 0 10px 0',
						fontSize: '32px',
						fontWeight: '700',
						background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px'
					}}>
						<span style={{ fontSize: '36px' }}>📰</span>
						Welcome Back
					</h1>
					<p style={{
						margin: 0,
						color: '#666',
						fontSize: '16px'
					}}>
						Sign in to access your news dashboard
					</p>
				</div>

				{/* Form */}
				<form onSubmit={onSubmit} style={{ marginBottom: '20px' }}>
					<div style={{ marginBottom: '20px' }}>
						<label style={{
							display: 'block',
							marginBottom: '8px',
							fontWeight: '600',
							color: '#333',
							fontSize: '14px'
						}}>
							Email Address
						</label>
						<input
							type="email"
							placeholder="Enter your email"
							value={email}
							onChange={e => setEmail(e.target.value)}
							required
							autoComplete="email"
							style={{
								width: '100%',
								padding: '12px 16px',
								border: '2px solid #e0e0e0',
								borderRadius: '8px',
								fontSize: '16px',
								fontFamily: 'inherit',
								transition: 'all 0.3s',
								boxSizing: 'border-box'
							}}
							onFocus={(e) => {
								e.currentTarget.style.borderColor = '#667eea';
								e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
							}}
							onBlur={(e) => {
								e.currentTarget.style.borderColor = '#e0e0e0';
								e.currentTarget.style.boxShadow = 'none';
							}}
						/>
					</div>

					<div style={{ marginBottom: '24px' }}>
						<label style={{
							display: 'block',
							marginBottom: '8px',
							fontWeight: '600',
							color: '#333',
							fontSize: '14px'
						}}>
							Password
						</label>
						<input
							type="password"
							placeholder="Enter your password"
							value={password}
							onChange={e => setPassword(e.target.value)}
							required
							autoComplete="current-password"
							style={{
								width: '100%',
								padding: '12px 16px',
								border: '2px solid #e0e0e0',
								borderRadius: '8px',
								fontSize: '16px',
								fontFamily: 'inherit',
								transition: 'all 0.3s',
								boxSizing: 'border-box'
							}}
							onFocus={(e) => {
								e.currentTarget.style.borderColor = '#667eea';
								e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
							}}
							onBlur={(e) => {
								e.currentTarget.style.borderColor = '#e0e0e0';
								e.currentTarget.style.boxShadow = 'none';
							}}
						/>
					</div>

					{error && (
						<div style={{
							padding: '12px 16px',
							background: '#fff3cd',
							border: '2px solid #ffc107',
							borderRadius: '8px',
							color: '#856404',
							marginBottom: '20px',
							fontSize: '14px',
							fontWeight: '500'
						}}>
							⚠️ {error}
						</div>
					)}

					<button
						type="submit"
						style={{
							width: '100%',
							padding: '14px',
							background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
							color: 'white',
							border: 'none',
							borderRadius: '8px',
							fontSize: '16px',
							fontWeight: '600',
							cursor: 'pointer',
							transition: 'all 0.3s',
							boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
						}}
						onMouseEnter={(e) => {
							e.currentTarget.style.transform = 'translateY(-2px)';
							e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.transform = 'translateY(0)';
							e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
						}}
					>
						Sign In
					</button>
				</form>

				{/* Footer */}
				<div style={{
					textAlign: 'center',
					paddingTop: '20px',
					borderTop: '1px solid #e0e0e0'
				}}>
					<p style={{
						margin: 0,
						color: '#666',
						fontSize: '14px'
					}}>
						New here?{' '}
						<Link
							to="/signup"
							style={{
								color: '#667eea',
								textDecoration: 'none',
								fontWeight: '600',
								transition: 'color 0.3s'
							}}
							onMouseEnter={(e) => {
								e.currentTarget.style.color = '#764ba2';
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.color = '#667eea';
							}}
						>
							Create an account
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}


