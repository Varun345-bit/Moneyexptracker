'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { checkUser } from '@/lib/checkUser';  // ✅ use your helper

interface RecordData {
  text: string;
  amount: number;
  category: string;
  date: string;
}

interface RecordResult {
  data?: RecordData;
  error?: string;
}

async function addExpenseRecord(formData: FormData): Promise<RecordResult> {
  const textValue = formData.get('text');
  const amountValue = formData.get('amount');
  const categoryValue = formData.get('category');
  const dateValue = formData.get('date');

  if (
    !textValue ||
    textValue === '' ||
    !amountValue ||
    !categoryValue ||
    categoryValue === '' ||
    !dateValue ||
    dateValue === ''
  ) {
    return { error: 'Text, amount, category, or date is missing' };
  }

  const text: string = textValue.toString();
  const amount: number = parseFloat(amountValue.toString());
  const category: string = categoryValue.toString();

  if (!(amount > 0 && amount <= 1000000)) {
    return { error: 'Amount must be more than 0 and at most 10,00,000' };
  }

  // Latest date that is "today" anywhere in the world (UTC+14)
  const latest = new Date(Date.now() + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (dateValue.toString() > latest) {
    return { error: 'Date cannot be in the future' };
  }

  let date: string;
  try {
    const inputDate = dateValue.toString();
    const [year, month, day] = inputDate.split('-');
    const dateObj = new Date(
      Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day), 12, 0, 0)
    );
    date = dateObj.toISOString();
  } catch (error) {
    console.error('Invalid date format:', error);
    return { error: 'Invalid date format' };
  }

  try {
    // ✅ Ensure Clerk user exists in DB
    const user = await checkUser();
    if (!user) {
      return { error: 'User not found' };
    }

    const createdRecord = await db.record.create({
      data: {
        text,
        amount,
        category,
        date,
        userId: user.clerkUserId, // ✅ FK matches schema
      },
    });

    const recordData: RecordData = {
      text: createdRecord.text,
      amount: createdRecord.amount,
      category: createdRecord.category,
      date: createdRecord.date?.toISOString() || date,
    };

    revalidatePath('/');

    return { data: recordData };
  } catch (error) {
    console.error('Error adding expense record:', error);
    return {
      error: 'An unexpected error occurred while adding the expense record.',
    };
  }
}

export default addExpenseRecord;
