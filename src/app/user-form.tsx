'use client';

import { wait } from 'foxts/wait';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

interface User {
  username: string
}

async function sendRequest(url: string, { arg }: { arg: { username: string } }) {
  await wait(1000); // Simulate sending a request and waiting for the response
  return { username: arg.username };
}

export default function UserForm() {
  const { data: user, isLoading, mutate } = useSWR<User>('/api/user', async () => {
    await wait(1000); // Simulate fetching user data
    return { username: 'john_doe' };
  });

  const { trigger, isMutating, data: mutationResult, error } = useSWRMutation('/api/user', sendRequest);

  async function formAction(formData: FormData) {
    const username = formData.get('username') as string;
    await trigger({ username });
    await mutate({ username });
  }

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 480, margin: '2rem auto', padding: '0 1rem' }}>
      <section style={{ marginBottom: '1.5rem' }}>
        <h2>Current User</h2>
        {isLoading
          ? (
            <p>Loading...</p>
          )
          : (
            <p>Username: <strong>{user?.username}</strong></p>
          )}
      </section>

      <section>
        <h2>Update Username</h2>
        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <input
            name="username"
            type="text"
            placeholder="New username"
            required
            style={{ flex: 1, padding: '0.4rem 0.6rem', fontSize: '1rem' }}
          />
          <p>After clicking the button, the button's text should change to "Saving..."</p>
          <button type="submit" disabled={isMutating} style={{ padding: '0.4rem 1rem', fontSize: '1rem' }}>
            {isMutating ? 'Saving...' : 'Update'}
          </button>
        </form>

        {mutationResult && (
          <p style={{ color: 'green', marginTop: '0.5rem' }}>
            Updated to: <strong>{mutationResult.username}</strong>
          </p>
        )}
        {error && (
          <p style={{ color: 'red', marginTop: '0.5rem' }}>
            Error: {error.message}
          </p>
        )}
      </section>
    </div>
  );
}
