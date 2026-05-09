import { OTPRecord } from '../types/otp';
const store = new Map<string, OTPRecord>([
  ['1', { id: '1', label: 'GitHub-Work', secret: 'JBSWY3DPEHPK3PXP', algorithm: 'SHA1', digits: 6, step: 30, createdAt: new Date().toISOString() }]
]);
export const otpStore = store;