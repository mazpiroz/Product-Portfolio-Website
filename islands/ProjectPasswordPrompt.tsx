import { useEffect, useState } from "preact/hooks";

export interface ProjectPasswordPromptProps {
  correctPassword: string;
}

export default function ProjectPasswordPrompt({ correctPassword }: ProjectPasswordPromptProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Check if already authenticated
    const isAuth = globalThis.localStorage?.getItem("portfolio_projects_auth") === "true";
    if (isAuth) {
      setIsAuthenticated(true);
    }
    setIsChecking(false);
  }, []);

  const handleSubmit = (e: Event) => {
    e.preventDefault();

    if (password === correctPassword) {
      // Store authentication in localStorage
      globalThis.localStorage?.setItem("portfolio_projects_auth", "true");
      setError(false);
      setIsAuthenticated(true);
    } else {
      setError(true);
      setPassword("");
    }
  };

  if (isChecking || isAuthenticated) {
    return null;
  }

  return (
    <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-md w-full p-8">
        <h2 class="text-2xl font-bold mb-4">Project Access</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          This project requires a password to view. Please enter the password to continue.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onInput={(e) => setPassword((e.target as HTMLInputElement).value)}
            placeholder="Enter password"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg mb-4 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-slate-500"
            autoFocus
          />

          {error && (
            <p class="text-red-600 dark:text-red-400 text-sm mb-4">
              Incorrect password. Please try again.
            </p>
          )}

          <div class="flex gap-3">
            <button
              type="submit"
              class="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Submit
            </button>
            <a
              href="/"
              class="flex-1 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 px-4 py-2 rounded-lg transition-colors text-center"
            >
              Cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
