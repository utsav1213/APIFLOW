import { currentUser } from '@/modules/authentication/actions';
import Header from '@/modules/Layout/components/header'

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  
  return (
    <div className="flex h-screen w-full flex-col">
      {/* @ts-ignore */}
      <Header user={user} /> 
      
      <main className="flex flex-1 overflow-hidden">
        <div className="flex h-full w-full">
          <div className="w-12 border-r border-zinc-800 bg-zinc-900">
            {/* Sidebar content can go here */}
          </div>
          
          <div className="flex-1 bg-zinc-950 overflow-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

