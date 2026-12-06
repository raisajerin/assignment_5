
import BannerImage from '../assets/banner-stack.png'
const Banner = () => {
    return (
        <section className="container mx-auto flex items-center justify-between py-14">
<div>
        <h1 className="text-4xl font-bold leading-tight">
            Build Your Ideal
            <br/>
            <span className="bg-gradient-to-r from-orange-600 to-purple-700 bg-clip-text text-transparent">
                Development Stack
            </span>
            </h1>  
            <p className="mt-4text-sm text-black-500 w-[450px]">
                Explore frontend, backend, database, and tooling options, compare them side by side, and put together the stack that fits your next project.</p>  
         <div className="mt-7 flex gap-3">
            <button className="btn btn=sm bg-gradient-to-r from-orange-500 to-pink-600 text-white border">
                Explore Technologies
            </button>
            <button className="btn btn=sm  "> Learn More</button>
            

         </div>
        
        
        </div> 
        <div>
            <img src={BannerImage} alt="Banner" />
        </div>
        </section>
        
    );
};

export default Banner;