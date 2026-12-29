const Category = () => {
    return(
<>

    <h2 className="text-center font-bold md:text-3xl p-5">Category</h2>

    <section className="md:flex md:flex-row md:justify-between m-4 flex-wrap">
    <div className="card w-80 p-1 shadow-2xl rounded-md ">
        <img className="w-full box-border h-70" src="../Images/Plier.png" alt="" />
        <span></span>
        <button className="flex justify-between text-center w-full p-1 border-l-4 border-amber-600">
            <div className="flex flex-col pl-2"> 
                <p className="font-bold text-2xl text-left">Plier</p>
                <p className="text-slate-400">Durable & Reliable</p>
            </div>
            <span className="h-full flex items-center"><span className="material-symbols-outlined bg-amber-600 rounded-2xl p-1">arrow_forward</span></span>
            </button>
    </div>
    <div className="card w-80 p-1 shadow-2xl rounded-md ">
        <img className="w-full box-border h-70" src="../Images/Hammer.png" alt="" />
        <span></span>
        <button className="flex justify-between text-center w-full p-1 border-l-4 border-amber-600">
            <div className="flex flex-col pl-2"> 
                <p className="font-bold text-2xl text-left">Hammer</p>
                <p className="text-slate-400">Build for Strength</p>
            </div>
            <span className="h-full flex items-center"><span className="material-symbols-outlined bg-amber-600 rounded-2xl p-1">arrow_forward</span></span>
            </button>
    </div>
    <div className="card w-80 p-1 shadow-2xl rounded-md ">
        <img className="w-full box-border h-70" src="../Images/Long Nose.png" alt="" />
        <span></span>
        <button className="flex justify-between text-center w-full p-1 border-l-4 border-amber-600">
            <div className="flex flex-col pl-2"> 
                <p className="font-bold text-2xl text-left">Long Nose</p>
                <p className="text-slate-400">Designed for Precision</p>
            </div>
            <span className="h-full flex items-center"><span className="material-symbols-outlined bg-amber-600 rounded-2xl p-1">arrow_forward</span></span>
            </button>
    </div>
    <div className="card w-80 p-1 shadow-2xl rounded-md ">
        <img className="w-full box-border h-70" src="../Images/Plier.png" alt="" />
        <span></span>
        <button className="flex justify-between text-center w-full p-1 border-l-4 border-amber-600">
            <div className="flex flex-col pl-2"> 
                <p className="font-bold text-2xl text-left">Cable Cutter</p>
                <p className="text-slate-400">Built for Clean Cuts</p>
            </div>
            <span className="h-full flex items-center"><span className="material-symbols-outlined bg-amber-600 rounded-2xl p-1">arrow_forward</span></span>
            </button>
    </div>
   
</section>
</>
    )
}

export default Category