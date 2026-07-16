import Header from "../features/Header.tsx"
import Body from "../features/Body.tsx"
function Dashboard(){
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
            <Header/>
            <main className="flex-1 w-full mx-auto p-4 sm:p-6 md:p-8">
                <Body/>
            </main>
        </div>
    )
}

export default Dashboard