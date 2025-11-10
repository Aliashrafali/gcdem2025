import { Head } from "@inertiajs/react";
import AppSidebar from "./AppSidebar";


export default function AppLayout({ children }) {
    return (
        <>
            <Head title="App" />
            <div className="flex">
                <AppSidebar></AppSidebar>
                <main className="ml-64 p-6 bg-slate-100 flex-1 min-h-screen">
                    {children}
                </main>
            </div>
            {/* <div className="fixed bottom-2 right-2 min-h-24 min-w-40">
                <Toaster />
            </div> */}
        </>
    );
}
