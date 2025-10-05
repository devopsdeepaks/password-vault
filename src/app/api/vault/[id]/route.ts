import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { vaultItems } from '@/lib/schema';
import { eq, and } from 'drizzle-orm';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { encryptedData } = await req.json();

    if (!encryptedData) {
      return NextResponse.json({ error: 'Encrypted data is required' }, { status: 400 });
    }

    const { id } = await params;

    const [item] = await db
      .update(vaultItems)
      .set({
        encryptedData,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(vaultItems.id, id),
          eq(vaultItems.userId, session.user.id)
        )
      )
      .returning();

    if (!item) {
      return NextResponse.json({ error: 'Vault item not found' }, { status: 404 });
    }

    return NextResponse.json({ item }, { status: 200 });
  } catch (error) {
    console.error('Update vault item error:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ 
      error: 'Failed to update vault item',
      message 
    }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const [item] = await db
      .delete(vaultItems)
      .where(
        and(
          eq(vaultItems.id, id),
          eq(vaultItems.userId, session.user.id)
        )
      )
      .returning();

    if (!item) {
      return NextResponse.json({ error: 'Vault item not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Vault item deleted' }, { status: 200 });
  } catch (error) {
    console.error('Delete vault item error:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ 
      error: 'Failed to delete vault item',
      message 
    }, { status: 500 });
  }
}
