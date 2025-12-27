import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { logout } from '../auth';

type User = {
	id: string;
	email: string;
	role: 'user' | 'admin';
	status: 'pending' | 'approved' | 'blocked';
	createdAt: string;
};

export default function AdminUsers() {
	const [users, setUsers] = useState<User[]>([]);
	const [error, setError] = useState<string | null>(null);

	async function load() {
		try {
			const res = await api.get('/admin/users');
			setUsers(res.data);
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Failed to load users');
		}
	}

	useEffect(() => { load(); }, []);

	async function approve(id: string) {
		await api.post(`/admin/users/${id}/approve`);
		await load();
	}

	async function block(id: string) {
		await api.post(`/admin/users/${id}/block`);
		await load();
	}

	const navigate = useNavigate();

	return (
		<div style={{ maxWidth: 720, margin: '20px auto' }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
				<h2 style={{ margin: 0 }}>Admin: Users</h2>
				<div>
					<button 
						onClick={() => navigate('/')} 
						style={{ marginRight: 8 }}
					>
						Dashboard
					</button>
					<button onClick={logout}>Logout</button>
				</div>
			</div>
			{error && <p style={{ color: 'red' }}>{error}</p>}
			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr>
						<th align="left">Email</th>
						<th align="left">Role</th>
						<th align="left">Status</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{users.map(u => (
						<tr key={u.id}>
							<td>{u.email}</td>
							<td>{u.role}</td>
							<td>{u.status}</td>
							<td style={{ textAlign: 'right' }}>
								<button onClick={() => approve(u.id)} disabled={u.status === 'approved'}>Approve</button>
								<button onClick={() => block(u.id)} style={{ marginLeft: 8 }} disabled={u.status === 'blocked'}>Block</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}


