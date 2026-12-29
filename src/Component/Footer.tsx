import '../Style/Component/Footer.css'

const Footer = () => {
return(
    <>
    <footer className="footer md:flex  justify-between  text-white bg-slate-900 w-full p-2">
    <span><img className='md:w-120' src="../Images/AFTLogo03.png" alt="" /></span>
    <span>links</span>
    <span>contact details</span>
    </footer>
    <section className='h-10 bg-slate-800'>
        <p className='text-white '>Made with love by Mohammed Anis</p>
    </section>
    </>
)
}

export default Footer