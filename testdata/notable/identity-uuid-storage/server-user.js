const userId = crypto.randomUUID();
await db.insert(user).values({id: userId, email});
