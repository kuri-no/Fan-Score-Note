import { logout } from '@/actions/auth';

export default function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="block text-sm font-bold text-primary transition-opacity duration-400 ease-base hover:opacity-80 max-md:text-xs"
      >
        ログアウト
      </button>
    </form>
  );
}
