import type { Mood, MoodType } from '@repo/database';
import { api } from './api';

export async function createMood(type: MoodType): Promise<Mood> {
  return api<Mood>('/moods', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type }),
  });
}

export async function getMoods(): Promise<Mood[]> {
  return api<Mood[]>('/moods', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
}
