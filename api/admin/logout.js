import { handleAdminLogout } from '../_lib/adminAuth.js';

export default function handler(req, res) {
  return handleAdminLogout(req, res);
}
