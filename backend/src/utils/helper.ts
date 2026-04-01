import crypto from 'crypto';
import bcrypt from 'bcrypt';


export function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}


export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash(password, salt);
  return hash;
};

export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(plainPassword, hashedPassword);
};