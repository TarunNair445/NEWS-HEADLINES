export function isLoggedIn(): boolean {
	return !!localStorage.getItem('token');
}

export function isAdmin(): boolean {
	return localStorage.getItem('role') === 'admin';
}

export function setRole(role: 'user' | 'admin' | null) {
	if (role) localStorage.setItem('role', role);
	else localStorage.removeItem('role');
}

export function decodeJWT(token: string): { sub?: string; role?: string } | null {
	try {
		const parts = token.split('.');
		if (parts.length !== 3) return null;
		const payload = parts[1];
		// Add padding if needed for base64 decoding
		let base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
		while (base64.length % 4) {
			base64 += '=';
		}
		const decoded = JSON.parse(atob(base64));
		return decoded;
	} catch {
		return null;
	}
}

export function logout() {
	localStorage.removeItem('token');
	localStorage.removeItem('role');
	if (typeof window !== 'undefined') {
		window.location.href = '/login';
	}
}


