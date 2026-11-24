import Image from "next/image";
import Loader from '@/assets/loader.gif';

const Loading = async () => {

    return (<div className="flex justify-center items-center h-screen">
        <Image src={Loader} height={150} width={150} alt="Loading..." />
    </div>);
}
 
export default Loading;