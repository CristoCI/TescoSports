import { PageHeader } from "@/components/page-header";
import { LoginForm } from "./components/login-form";

export default function LoginPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        title="Login"
        description="Access your account to manage equipment rentals."
      />
      <div className="mx-auto max-w-md">
        <LoginForm />
      </div>
    </main>
  );
}
