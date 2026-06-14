import React from 'react'
import Button from './Button'

const Hero = () => {
  return (
    <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            
                .font-berkshire {
                    font-family: 'Berkshire Swash', cursive;
                }
            `}</style>
            <section className="flex flex-col items-center pb-48 text-center text-sm text-black max-md:px-2 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/bg-gradient.png')] bg-cover bg-center"><br /> <br />
                <h1 className="font-berkshire text-[45px]/[52px] md:text-6xl/[65px] mt-6 max-w-4xl">
                    The Place Where You Can Play With Your Cart .
                </h1>
                <p className="text-base mt-2 max-w-xl">The place where you can find comfortable clothes and best equipments for your game .</p>
                <p className="text-base mt-3 md:mt-7 max-w-xl">
                    Get your favroite item early and unlock our limited-time discount rate.
                </p>
            
               {/* <button className="bg-white text-slate-800 hover:bg-gray-200 text-nowrap px-8 md:px-10 h-12 mr-2 rounded-full font-medium transition">
                  Let's Play
               </button> */}
                <div className="mt-6">
                <Button value="Let's Play" target="/products" />
                </div>
                

            </section>
        </>
  )
}

export default Hero





// export default function Example() {
//     return (
//         <>
//             <style>{`
//                 @import url('https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
//                 * {
//                     font-family: 'Poppins', sans-serif;
//                 }
            
//                 .font-berkshire {
//                     font-family: 'Berkshire Swash', cursive;
//                 }
//             `}</style>
//             <section className="flex flex-col items-center pb-48 text-center text-sm text-black max-md:px-2 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/bg-gradient.png')] bg-cover bg-center"><br /> <br />
//                 <h1 className="font-berkshire text-[45px]/[52px] md:text-6xl/[65px] mt-6 max-w-4xl">
//                     The Place Where You Can Play With Your Cart .
//                 </h1>
//                 <p className="text-base mt-2 max-w-xl">The place where you can find comfortable clothes and best equipments for your game .</p>
//                 <p className="text-base mt-3 md:mt-7 max-w-xl">
//                     Get your favroite item early and unlock our limited-time discount rate.
//                 </p>
            
//                {/* <button className="bg-white text-slate-800 hover:bg-gray-200 text-nowrap px-8 md:px-10 h-12 mr-2 rounded-full font-medium transition">
//                   Let's Play
//                </button> */}
    
                

//             </section>
//         </>
//     );
// };