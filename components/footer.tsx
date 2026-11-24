import { APP_NAME } from "@/lib/constants";

async function getCurrentYear() {
  'use cache';

  return new Date().getFullYear();
}

const Footer = async () => {
    const currentYear = await getCurrentYear()

    return (
    <footer className="border-t">
        <div className="flex-center p-5">
            {currentYear} {APP_NAME}. All rights reserved.
        </div>
    </footer>);
}
 
export default Footer;