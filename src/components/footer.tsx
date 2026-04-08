export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-text-secondary text-sm">
          &copy; {new Date().getFullYear()} Joombricks. All rights reserved.
        </p>
        <p className="text-text-secondary text-sm">McLean, VA</p>
      </div>
    </footer>
  );
}
