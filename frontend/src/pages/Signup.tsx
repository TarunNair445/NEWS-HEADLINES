import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export default function Signup() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setMessage(null);
		try {
			await api.post('/auth/signup', { email, password });
			setMessage('Signup successful. Await admin approval.');
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Signup failed');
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
						Join Us
					</h1>
					<p style={{
						margin: 0,
						color: '#666',
						fontSize: '16px'
					}}>
						Create your account to start reading news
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
							placeholder="Create a password"
							value={password}
							onChange={e => setPassword(e.target.value)}
							required
							autoComplete="new-password"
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

					{message && (
						<div style={{
							padding: '12px 16px',
							background: '#d4edda',
							border: '2px solid #28a745',
							borderRadius: '8px',
							color: '#155724',
							marginBottom: '20px',
							fontSize: '14px',
							fontWeight: '500'
						}}>
							✅ {message}
						</div>
					)}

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
						Create Account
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
						Already have an account?{' '}
						<Link
							to="/login"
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
							Sign in
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}


