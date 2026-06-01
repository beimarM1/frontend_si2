import { authRepository } from '../../../infrastructure/repositories/authRepository';

export async function confirmPasswordReset({ uid, token, newPassword }) {
	const payload = {
		uid: String(uid || '').trim(),
		toke
		
		
		
		n: String(token || '').trim(),
		new_password: String(newPassword || '').trim(),
	};

	return authRepository.confirmPasswordReset(payload);
}

