import { LoginForm } from "./components/login-form";

export default function LoginPage() {
  return (
    <main className="container mx-auto px-4 py-8 flex min-h-screen items-center justify-center">
      <div className="mx-auto max-w-md w-full">
        <LoginForm />
      </div>
    </main>
  );
}
