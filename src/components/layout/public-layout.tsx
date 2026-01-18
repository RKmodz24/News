import Header from './header';
import Footer from './footer';
import PublicSidebar from './public-sidebar';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">{children}</div>
            <aside className="lg:col-span-1">
              <PublicSidebar />
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
