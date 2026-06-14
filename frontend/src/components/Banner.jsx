import Button from './Button'

export default function Example() {
    return (
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 p-10   font-medium text-sm text-white bg-gray-900 shadow-lg border border-gray-800">
            {/* Left Side: Text Content */}
            <div className="text-center sm:text-left sm:pl-12">
                <p className="text-lg font-semibold tracking-wide">
                    Get <span className="text-yellow-400 font-bold">20% OFF</span> on 
                    <br />
                    Your First Order Now!
                </p>
            </div>

            {/* Right Side: Button */}
            <div className="w-full sm:w-auto flex justify-center sm:justify-end sm:pr-12">
                <Button value="Let's Get" target="" />
            </div>
        </div>
    );
};