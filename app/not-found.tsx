import Image from "next/image";
import { APP_NAME } from "@/lib/constants";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button"; 

const NotFound = () => {
    return ( <div className="flex flex-col items-center justify-center min-h-screen">
        <Image src="/images/logo.svg" height={48} width={48} alt={`${APP_NAME} logo`} />
        <div className="p-6 rounded-lg shadow-md w-1/3 text-center">
            <h1 className="text-3xl font-bold mb-4">Not Found</h1>
            <p className="text-destructive mb-4">Requested page is not found.</p>
            <Link href="/" className={buttonVariants({variant: 'default'})}>Go to Homepage</Link>
        </div>
    </div> );
}
 
export default NotFound;