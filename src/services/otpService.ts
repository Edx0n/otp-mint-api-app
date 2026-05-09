import { authenticator } from 'otplib';
import { otpStore } from '../store/memory';
import { OTPRecord } from '../types/otp';
export const listRecords = () => Array.from(otpStore.values());
export const getRecord = (id: string) => otpStore.get(id);
export const createRecord = (data: Omit<OTPRecord, 'id' | 'createdAt'>) => {
  const id = Math.random().toString(36).substring(2, 9);
  const record: OTPRecord = { ...data, id, createdAt: new Date().toISOString() };
  otpStore.set(id, record);
  return record;
};
export const verifyToken = (id: string, token: string) => {
  const record = otpStore.get(id);
  if (!record) return null;
  return authenticator.check(token, record.secret);
};