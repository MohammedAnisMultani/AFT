const Navbar = () => {
return(
    <>
    <nav className="bg-slate-900 text-white flex flex-wrap justify-between items-center p-2">
        <span className="">
            <img className="w-30 md:h-11" src="../Images/AFTLogo03.png" alt="" />
        </span>
        <span className="flex justify-center items-center">
            <input className="bg-white rounded-l-sm md:w-100 p-0.5" type="text" name="" id="" />
            <button className="bg-orange-500 p-0.5 rounded-r-sm font-bold pl-2 pr-2">Search</button>
        </span>
        <section className="flex md:gap-3 w-full justify-evenly md:w-auto">
            <div className="cart flex flex-col items-center">
                <span className="material-symbols-outlined p-0.5 rounded-sm">shopping_cart</span>
                <p className="text-xs">Cart</p>
            </div>
            <div className="flex flex-col items-center">
                <span className="material-symbols-outlined p-0.5 rounded-sm">person</span>
                <p className="text-xs">Account</p>
            </div>
        </section>
    </nav>
    </>
)
}

export default Navbar