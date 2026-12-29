const Carousel = () => {

const sliderArray:string[] = ["../Images/Plier-slider.png"]

return(
   <>
    <div>
        {sliderArray.map((item,index) => {
            return(
                <div key={index}>
                <img className="md:h-150 w-full" src={item} alt="" />
                </div>
            )
        })}
    </div>
    </>
)
}

export default Carousel