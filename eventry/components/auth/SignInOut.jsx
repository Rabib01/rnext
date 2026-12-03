'use client'
import Link from "next/link";
import { useAuth } from "@/app/hooks/useAuth"
import { useRouter } from "next/navigation";

const SignInOut = () => {
    const { auth, setAuth } = useAuth();
    const router = useRouter();

    const logout = () => {
        // amra chaina kono user amader context e thakuk logout er somoi ! 
        setAuth(null);
        router.push('/login')
        // router.push() we use when we want to implement conditional routing ! 
    }

  return (
    <div>
        {/* auth jodi pai taile hocche authenticated user, auth jodi na thake then do something else !  */}
        {
            auth ? (
                <>
                    <span className="mx-2">Hello, {auth?.name}</span>
                    <span className="mx-1">|</span>
                    <a className="cursor-pointer" onClick={logout}>Logout</a>
                </>
            ) : (<Link href="/login">Login</Link>)
        }
    </div>
  )
}

export default SignInOut
