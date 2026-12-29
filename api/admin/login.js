import { handleAdminLogin } from '../_lib/adminAuth.js';

export default function handler(req, res) {
  return handleAdminLogin(req, res);
}
