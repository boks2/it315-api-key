import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export function TopNav() {
  return (
    <nav
      className="relative z-50 w-full border-b border-white/20 bg-cover bg-center shadow-sm"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Nav Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-4 flex items-center justify-between text-white">
        {/* Logo / Title */}
        <div className="text-2xl font-bold tracking-tight">IT315</div>

        {/* Auth Section */}
        <div>
          <SignedOut>
            <div className="flex items-center gap-4">
              <div className="text-white text-sm font-medium">Please Sign In</div>
              <SignInButton>
                <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700 transition">
                  Sign In
                </button>
              </SignInButton>
            </div>
          </SignedOut>

          <SignedIn>
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  userButtonBox:
                    "border border-white/30 rounded-full shadow-md",
                },
              }}
            />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}
