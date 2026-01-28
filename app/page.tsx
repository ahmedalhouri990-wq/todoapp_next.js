import TodoApp from "../components/TodoApp";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl py-16 px-6">
        <div className="mx-auto max-w-xl">
          <h1 className="mb-6 text-4xl font-bold">My Todo App</h1>
          <TodoApp />
        </div>
      </main>
    </div>
  );
}
