import { env } from '@/env';
import { auth } from '@repo/auth/server';
// import { database } from '@repo/database';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { AvatarStack } from './components/avatar-stack';
import { Cursors } from './components/cursors';
import { Header } from './components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@repo/design-system/components/ui/card';
import { Calendar } from 'lucide-react';
import { Button } from '@repo/design-system/components/ui/button';
import Link from 'next/link';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@repo/auth/client';

const title = 'Acme Inc';
const description = 'My application.';

const CollaborationProvider = dynamic(() =>
  import('./components/collaboration-provider').then(
    (mod) => mod.CollaborationProvider
  )
);

export const metadata: Metadata = {
  title,
  description,
};

const App = async () => {
  // const pages = await database.page.findMany();
  // const { orgId } = await auth();

  // if (!orgId) {
  //   notFound();
  // }

  return (
    <>
      {/* <Header pages={['Building Your Application']} page="Data Fetching">
          <AvatarStack />
        {env.LIVEBLOCKS_SECRET && (
          <CollaborationProvider orgId={orgId}>
            <Cursors />
          </CollaborationProvider>
        )}
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton />
        </SignedOut>
      </Header> */}
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Calendar className="h-6 w-6 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl">Event Manager</CardTitle>
            <p className="text-muted-foreground">Manage your events with ease</p>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/events">Go to Events</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default App;
