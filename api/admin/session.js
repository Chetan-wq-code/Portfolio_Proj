import { handleAdminSession } from '../_lib/adminAuth.js';

export default function handler(req, res) {
  return handleAdminSession(req, res);
}
